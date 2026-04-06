function greet(name) {
  return `Halo, ${name}!`;
}

function getCurrentTime() {
  return new Date().toLocaleString('id-ID');
}

module.exports = { greet, getCurrentTime };
