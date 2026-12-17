function loginUser(phone, password) {
  const cleanPhone = typeof phone === 'string' ? phone.trim() : '';
  const cleanPassword = typeof password === 'string' ? password.trim() : '';

  if (!cleanPhone || !cleanPassword) {
    throw new Error('Утасны дугаар болон нууц үг шаардлагатай!');
  }

  return {
    success: true,
    phone: cleanPhone
  };
}

module.exports = loginUser;
