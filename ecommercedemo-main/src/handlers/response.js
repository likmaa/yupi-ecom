// const randomNumber = require("../utils/randomNumber");
// const { encrypt } = require("../services/cryptoService");

export function sendResponse(res, status, responseMsg, additionalProps) {
//   const randomKey = randomNumber();
  const apiResponse = {
    status: status,
    responseMsg: responseMsg,
    ...additionalProps,
  };
//   encryption to be implement on uat/prod
//   const response = {
//     // response: encrypt(JSON.stringify(apiResponse), randomKey),
//     // msg: encrypt(randomKey)
//     // msg: randomKey
//   };
  res.status(status).send(apiResponse);
}

// module.exports = { sendResponse };
