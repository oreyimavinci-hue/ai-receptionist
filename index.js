const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));

// Simple test route (for checking if server is alive)
app.get("/", (req, res) => {
  res.send("AI Receptionist is running");
});

// This is where Twilio will send calls later
app.post("/voice", (req, res) => {
  const VoiceResponse = require("twilio").twiml.VoiceResponse;
  const twiml = new VoiceResponse();

  twiml.say("Hello. This is your AI receptionist. How can I help you?");

  res.type("text/xml");
  res.send(twiml.toString());
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log("Server running on port " + port);
});
