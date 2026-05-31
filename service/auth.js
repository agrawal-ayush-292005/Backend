const jwt=require("jsonwebtoken");

function setUser(id, user) {

}

function getUser(id) {
  return sessionIdToUserMap.get(id);
}

module.exports = {
  setUser,
  getUser,
};
