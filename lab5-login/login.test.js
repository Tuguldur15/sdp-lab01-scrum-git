const loginUser = require('./login');

test('Зөв утасны дугаар болон нууц үгээр амжилттай нэвтэрнэ', () => {
  expect(loginUser('99112233', 'secret123')).toEqual({
    success: true,
    phone: '99112233'
  });
});

test('Утасны дугаар эсвэл нууц үг хоосон бол алдаа заана', () => {
  expect(() => loginUser('', 'secret123')).toThrow('Утасны дугаар болон нууц үг шаардлагатай!');
});
