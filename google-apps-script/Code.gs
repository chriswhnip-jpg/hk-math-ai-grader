/**
 * 數理閱卷室 · 學校 Google Drive / Google Sheets 統計紀錄與學生帳戶備份腳本
 *
 * 使用步驟（只需設定一次，約 2 分鐘）：
 * 1. 喺學校 Google Drive 建立一個新的 Google 試算表（例如命名為「中學數學AI改卷統計紀錄」）。
 * 2. 點選頂部選單：擴充功能 > Apps Script。
 * 3. 將原本的程式碼全選刪除，貼上本檔案全部內容，然後按 Ctrl+S 儲存。
 * 4. （可選）修改下方 SECRET_TOKEN 為你自己設定的密碼（須與 Render / 系統設定一致）。
 * 5. 點選右上角「部署」>「新增部署作業」：
 *    - 類型：網頁應用程式（Web app）
 *    - 執行身分：我（你的學校 Google 帳戶）
 *    - 誰可以存取：所有人
 * 6. 複製「網頁應用程式網址」（https://script.google.com/macros/s/.../exec），
 *    貼上到 Render 環境變數 GDRIVE_WEBHOOK_URL 或系統「⚙ 系統設定 > 學校 Google Drive 同步」即完成！
 *
 * （註：本腳本自動維護 3 張工作表：「作答明細」、「全班錯題統計」、「學生帳戶備份」；
 *  Render 免費版重啟時會自動從「學生帳戶備份」及「作答明細」還原資料，確保帳戶與紀錄永不流失！）
 */

const SECRET_TOKEN = '';
const ARCHIVE_FOLDER_ID = '';

const SHEET_RECORDS = '作答明細';
const SHEET_SUMMARY = '全班錯題統計';
const SHEET_USERS = '學生帳戶備份';

const RECORD_HEADERS = [
  '紀錄ID',
  '提交時間',
  '班別',
  '學號',
  '學生姓名',
  '年級/課題',
  '題目名稱',
  '練習輪次',
  '評改方式',
  '得分',
  '滿分',
  '得分率(%)',
  '錯因標籤',
  '錯處診斷',
  '下步重點',
  '題目摘要',
  '手寫圖連結',
  '登入帳號'
];

const USER_HEADERS = [
  '用戶ID',
  '角色',
  '登入帳號',
  '班別',
  '學號',
  '姓名',
  '密碼雜湊',
  '狀態',
  '建立時間'
];

function ensureSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let recSheet = ss.getSheetByName(SHEET_RECORDS);
  if (!recSheet) {
    recSheet = ss.insertSheet(SHEET_RECORDS);
    recSheet.appendRow(RECORD_HEADERS);
    recSheet.setFrozenRows(1);
    recSheet.getRange(1, 1, 1, RECORD_HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#1e40af')
      .setFontColor('#ffffff');
  } else if (recSheet.getLastRow() === 0) {
    recSheet.appendRow(RECORD_HEADERS);
    recSheet.setFrozenRows(1);
  }

  let sumSheet = ss.getSheetByName(SHEET_SUMMARY);
  if (!sumSheet) {
    sumSheet = ss.insertSheet(SHEET_SUMMARY);
    setupSummarySheet(sumSheet);
  }

  let userSheet = ss.getSheetByName(SHEET_USERS);
  if (!userSheet) {
    userSheet = ss.insertSheet(SHEET_USERS);
    userSheet.appendRow(USER_HEADERS);
    userSheet.setFrozenRows(1);
    userSheet.getRange(1, 1, 1, USER_HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#17202a')
      .setFontColor('#ffffff');
  }

  return { ss, recSheet, sumSheet, userSheet };
}

function setupSummarySheet(sheet) {
  sheet.clear();
  sheet.getRange('A1').setValue('中學數學（必修部分）全班改卷與錯題統計總覽').setFontSize(14).setFontWeight('bold');
  sheet.getRange('A3:B7').setValues([
    ['總提交作答次數', `=COUNTA('${SHEET_RECORDS}'!A2:A)`],
    ['全班平均得分率 (%)', `=IFERROR(ROUND(AVERAGE('${SHEET_RECORDS}'!L2:L), 1), 0)`],
    ['80% 或以上過關次數', `=COUNTIF('${SHEET_RECORDS}'!L2:L, ">=80")`],
    ['AI 批改次數', `=COUNTIF('${SHEET_RECORDS}'!I2:I, "*AI*")`],
    ['學生自對計分次數', `=COUNTIF('${SHEET_RECORDS}'!I2:I, "*自對*")`]
  ]);
  sheet.getRange('A3:A7').setFontWeight('bold').setBackground('#f1eee7');

  sheet.getRange('A9').setValue('各課題得分表現（自動彙總）').setFontSize(12).setFontWeight('bold');
  sheet.getRange('A10').setFormula(
    `=IFERROR(QUERY('${SHEET_RECORDS}'!A2:L, "select F, count(A), round(avg(L),1), sum(J), sum(K) where F is not null group by F order by avg(L) asc label F '課題', count(A) '作答次數', round(avg(L),1) '平均得分率(%)', sum(J) '總得分', sum(K) '總滿分'", 0), "暫無資料")`
  );

  sheet.getRange('A24').setValue('各班別得分表現（自動彙總）').setFontSize(12).setFontWeight('bold');
  sheet.getRange('A25').setFormula(
    `=IFERROR(QUERY('${SHEET_RECORDS}'!A2:L, "select C, count(A), round(avg(L),1) where C is not null group by C order by C asc label C '班別', count(A) '作答次數', round(avg(L),1) '平均得分率(%)'", 0), "暫無資料")`
  );
  sheet.autoResizeColumns(1, 6);
}

function saveImagesToDrive(record) {
  if (!ARCHIVE_FOLDER_ID || !Array.isArray(record.images) || record.images.length === 0) {
    return '';
  }
  try {
    const folder = DriveApp.getFolderById(ARCHIVE_FOLDER_ID);
    const links = [];
    record.images.slice(0, 3).forEach((dataUrl, idx) => {
      const m = String(dataUrl).match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
      if (!m) return;
      const bytes = Utilities.base64Decode(m[2]);
      const ext = m[1].includes('png') ? 'png' : 'jpg';
      const safeName = `${record.className || '未填班別'}_${record.studentNo || '00'}_${record.studentName || '匿名'}_${record.id}_${idx + 1}.${ext}`;
      const blob = Utilities.newBlob(bytes, m[1], safeName);
      const file = folder.createFile(blob);
      links.push(file.getUrl());
    });
    return links.join('\n');
  } catch (err) {
    return `圖片存檔略過：${err.message}`;
  }
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return jsonOut({ ok: true, service: 'HK Secondary Math AI Grader - School Google Drive Sync v2' });
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const payload = JSON.parse(raw);

    if (SECRET_TOKEN && String(payload.secret || '') !== SECRET_TOKEN) {
      return jsonOut({ ok: false, error: '同步密鑰（Secret Token）不符，請檢查設定。' });
    }

    const { ss, recSheet, userSheet } = ensureSheets();

    if (payload.action === 'ping') {
      return jsonOut({
        ok: true,
        spreadsheetName: ss.getName(),
        spreadsheetUrl: ss.getUrl(),
        existingRows: Math.max(0, recSheet.getLastRow() - 1),
        existingUsers: Math.max(0, userSheet.getLastRow() - 1)
      });
    }

    // Backup student/teacher accounts to School Google Drive
    if (payload.action === 'save_users') {
      const users = Array.isArray(payload.users) ? payload.users : [];
      userSheet.clear();
      userSheet.appendRow(USER_HEADERS);
      userSheet.setFrozenRows(1);
      userSheet.getRange(1, 1, 1, USER_HEADERS.length)
        .setFontWeight('bold')
        .setBackground('#17202a')
        .setFontColor('#ffffff');

      if (users.length > 0) {
        const rows = users.map(u => [
          String(u.id || ''),
          String(u.role || 'student'),
          String(u.username || ''),
          String(u.className || ''),
          String(u.studentNo || ''),
          String(u.studentName || ''),
          String(u.passwordHash || ''),
          u.active === false ? 'disabled' : 'active',
          String(u.createdAt || '')
        ]);
        userSheet.getRange(2, 1, rows.length, USER_HEADERS.length).setValues(rows);
      }
      return jsonOut({ ok: true, savedUsers: users.length, spreadsheetName: ss.getName() });
    }

    // Restore accounts & recent records on Render cold start
    if (payload.action === 'load_state') {
      const users = [];
      const uLast = userSheet.getLastRow();
      if (uLast > 1) {
        const vals = userSheet.getRange(2, 1, uLast - 1, USER_HEADERS.length).getValues();
        vals.forEach(r => {
          if (!r[2]) return;
          users.push({
            id: String(r[0]),
            role: String(r[1] || 'student'),
            username: String(r[2]),
            className: String(r[3] || ''),
            studentNo: String(r[4] || ''),
            studentName: String(r[5] || ''),
            passwordHash: String(r[6] || ''),
            active: String(r[7] || 'active') !== 'disabled',
            createdAt: String(r[8] || '')
          });
        });
      }

      const records = [];
      const rLast = recSheet.getLastRow();
      if (rLast > 1) {
        const maxCols = Math.min(recSheet.getLastColumn(), RECORD_HEADERS.length);
        const startRow = Math.max(2, rLast - 499);
        const vals = recSheet.getRange(startRow, 1, rLast - startRow + 1, maxCols).getValues();
        for (let i = vals.length - 1; i >= 0; i--) {
          const r = vals[i];
          if (!r[0]) continue;
          records.push({
            id: String(r[0]),
            createdAt: r[1] instanceof Date ? r[1].toISOString() : String(r[1] || ''),
            className: String(r[2] || '未填班別'),
            studentNo: String(r[3] || ''),
            studentName: String(r[4] || '匿名學生'),
            topicName: String(r[5] || ''),
            questionTitle: String(r[6] || ''),
            roundLabel: String(r[7] || '原題'),
            gradingMethod: String(r[8] || 'AI 改卷'),
            scoreEarned: Number(r[9] || 0),
            maxMarks: Number(r[10] || 5),
            percentage: Number(r[11] || 0),
            errorTags: String(r[12] || '').split('、').filter(Boolean),
            errorDiagnosis: String(r[13] || ''),
            nextPracticeFocus: String(r[14] || ''),
            questionSnippet: String(r[15] || ''),
            username: maxCols >= 18 ? String(r[17] || '') : '',
            syncedToDrive: true
          });
        }
      }

      return jsonOut({ ok: true, users, records, spreadsheetName: ss.getName() });
    }

    // Default: Append grading records
    const incoming = Array.isArray(payload.records)
      ? payload.records
      : (payload.record ? [payload.record] : []);

    if (incoming.length === 0) {
      return jsonOut({ ok: false, error: '沒有可寫入的紀錄資料。' });
    }

    const lastRow = recSheet.getLastRow();
    const existingIds = new Set();
    if (lastRow > 1) {
      const idValues = recSheet.getRange(2, 1, lastRow - 1, 1).getValues();
      idValues.forEach(r => {
        if (r[0]) existingIds.add(String(r[0]));
      });
    }

    let appended = 0;
    const rowsToAdd = [];
    for (const rec of incoming) {
      const recId = String(rec.id || `rec-${Date.now()}-${appended}`);
      if (existingIds.has(recId)) continue;
      existingIds.add(recId);

      const imgLinks = saveImagesToDrive(rec);
      rowsToAdd.push([
        recId,
        rec.createdAt || new Date().toISOString(),
        rec.className || '未填班別',
        rec.studentNo || '',
        rec.studentName || '匿名學生',
        rec.topicName || '中學數學（必修部分）',
        rec.questionTitle || '',
        rec.roundLabel || '原題',
        rec.gradingMethod || 'AI 改卷',
        Number(rec.scoreEarned ?? 0),
        Number(rec.maxMarks ?? 5),
        Number(rec.percentage ?? 0),
        Array.isArray(rec.errorTags) ? rec.errorTags.join('、') : String(rec.errorTags || ''),
        rec.errorDiagnosis || '',
        rec.nextPracticeFocus || '',
        String(rec.questionSnippet || '').slice(0, 180),
        imgLinks,
        rec.username || ''
      ]);
      appended++;
    }

    if (rowsToAdd.length > 0) {
      const cols = Math.min(RECORD_HEADERS.length, Math.max(recSheet.getLastColumn(), RECORD_HEADERS.length));
      if (recSheet.getLastColumn() < RECORD_HEADERS.length) {
        recSheet.getRange(1, 18).setValue('登入帳號').setFontWeight('bold').setBackground('#1e40af').setFontColor('#ffffff');
      }
      recSheet.getRange(recSheet.getLastRow() + 1, 1, rowsToAdd.length, cols)
        .setValues(rowsToAdd);
    }

    return jsonOut({
      ok: true,
      appended,
      skippedDuplicates: incoming.length - appended,
      spreadsheetName: ss.getName(),
      spreadsheetUrl: ss.getUrl()
    });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}
