const getFullYear = () => {
  const currentYear = new Date().getFullYear();
  return currentYear;
};

const getFooterCopy = (isIndex) => {
  if (isIndex) {
    return 'Holberton School';
  }
  return 'Holberton School main dashboard';
};

module.exports = {
  getFooterCopy,
  getFullYear,
};
