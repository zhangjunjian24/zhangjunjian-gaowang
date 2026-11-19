/* 姓名：张钧健 | 学号：24001010331 | 时间：2026-11-19 | 大模型：Seed-Code */
function Zhang_res(res, code, msg, data) {
  res.json({ code, msg, data: data === undefined ? null : data });
}

function Zhang_ok(res, data, msg) {
  Zhang_res(res, 0, msg || 'ok', data);
}

function Zhang_err(res, msg, code) {
  Zhang_res(res, code === undefined ? 1 : code, msg || 'error', null);
}

module.exports = { Zhang_res, Zhang_ok, Zhang_err };
