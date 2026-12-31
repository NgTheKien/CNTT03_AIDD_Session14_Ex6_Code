// Tính tiền đơn giặt và dòng hóa đơn in ở quầy.
// Viết từ 2024, sửa nhiều lần theo bảng giá dán ở quầy. Chưa có test.
// order = { service, kg, item_count, rush, member }
const { vnd } = require('./utils/money');

function calculatePrice(order) {
  let total = 0;
  let weightKg = order.kg;
  if (order.service === 'wash_dry') {
    if (weightKg < 3) weightKg = 3;
    weightKg = Math.ceil(weightKg * 2) / 2;
    total = weightKg * 15000;
    if (order.member && weightKg > 5) total = total - total * 10 / 100;
    if (order.rush) total = total + total * 50 / 100;
    total = Math.round(total / 1000) * 1000;
    return total;
  }
  if (order.service === 'wash_iron') {
    if (weightKg < 3) weightKg = 3;
    weightKg = Math.ceil(weightKg * 2) / 2;
    total = weightKg * 25000;
    if (order.member && weightKg > 5) total = total - total * 10 / 100;
    if (order.rush) total = total + total * 50 / 100;
    total = Math.round(total / 1000) * 1000;
    return total;
  }
  if (order.service === 'iron') {
    if (weightKg < 2) weightKg = 2;
    weightKg = Math.ceil(weightKg * 2) / 2;
    total = weightKg * 12000;
    if (order.member && weightKg > 5) total = total - total * 10 / 100;
    if (order.rush) total = total + total * 30 / 100;
    total = Math.round(total / 1000) * 1000;
    return total;
  }
  if (order.service === 'dry_clean') {
    let itemCount = order.item_count;
    if (!itemCount) itemCount = 0;
    total = itemCount * 60000;
    if (order.member && itemCount > 5) total = total - total * 10 / 100;
    if (order.rush) total = total + total * 50 / 100;
    total = Math.round(total / 1000) * 1000;
    return total;
  }
  return -1;
}

function invoiceLine(order) {
  let line = '';
  let weightKg = order.kg;
  if (order.service === 'wash_dry') {
    if (weightKg < 3) weightKg = 3;
    weightKg = Math.ceil(weightKg * 2) / 2;
    line = 'Giặt sấy ' + String(weightKg).replace('.', ',') + ' kg x ' + vnd(15000);
    if (order.member && weightKg > 5) line = line + ', thành viên -10%';
    if (order.rush) line = line + ', gấp +50%';
    line = line + ' = ' + vnd(calculatePrice(order));
    return line;
  }
  if (order.service === 'wash_iron') {
    if (weightKg < 3) weightKg = 3;
    weightKg = Math.ceil(weightKg * 2) / 2;
    line = 'Giặt ủi ' + String(weightKg).replace('.', ',') + ' kg x ' + vnd(25000);
    if (order.member && weightKg > 5) line = line + ', thành viên -10%';
    if (order.rush) line = line + ', gấp +50%';
    line = line + ' = ' + vnd(calculatePrice(order));
    return line;
  }
  if (order.service === 'iron') {
    if (weightKg < 2) weightKg = 2;
    weightKg = Math.ceil(weightKg * 2) / 2;
    line = 'Ủi ' + String(weightKg).replace('.', ',') + ' kg x ' + vnd(12000);
    if (order.member && weightKg > 5) line = line + ', thành viên -10%';
    if (order.rush) line = line + ', gấp +30%';
    line = line + ' = ' + vnd(calculatePrice(order));
    return line;
  }
  if (order.service === 'dry_clean') {
    let itemCount = order.item_count;
    if (!itemCount) itemCount = 0;
    line = 'Giặt khô ' + itemCount + ' món x ' + vnd(60000);
    if (order.member && itemCount > 5) line = line + ', thành viên -10%';
    if (order.rush) line = line + ', gấp +50%';
    line = line + ' = ' + vnd(calculatePrice(order));
    return line;
  }
  return 'Dịch vụ không rõ: ' + order.service;
}

module.exports = { calculatePrice, invoiceLine };
