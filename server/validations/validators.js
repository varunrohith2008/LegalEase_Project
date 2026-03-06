export const validateEmail = (email) => {
    const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    return regex.test(email);
};

export const validatePasswordScore = (password) => {
    // requires lowercase, uppercase, and digit characters
    const hasMixed = /[a-z]/.test(password) && /[A-Z]/.test(password);
    const hasNum = /\d/.test(password);
    return password.length >= 8 && hasMixed && hasNum;
};
