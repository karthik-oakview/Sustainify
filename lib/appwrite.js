import {Client, Account, Avatars,Databases, Functions} from 'react-native-appwrite';

export const client = new Client()
 .setEndpoint('https://cloud.appwrite.io/v1')
 .setProject('6886bf970004f0d5bfb1')
 .setPlatform('dev.netninja.SUSTAINIFY')


 export const account = new Account(client)
 export const avatars = new Avatars(client)
 export const databases = new Databases(client)
 export const functions = new Functions(client);

 // Function to send user message to chatbot
export async function sendMessageToChatbot(userMessage) {
  try {
    const execution = await functions.createExecution(
      "68d08a3f003430915700",
      JSON.stringify({ message: userMessage }),
      );
    //("Function response:", execution);
    // Always parse stdout
    let reply = "⚠️ No reply received.";
    try {
      const output = JSON.parse(execution.responseBody);
      if (output) {
        reply = output.reply || reply;
      }
    } catch (err) {
      console.warn("Failed to parse function stdout:", err);
      //console.log("Raw execution:", execution);
    }

    return reply;
  } catch (error) {
    console.error("Chatbot call error:", error);
    return "⚠️ Something went wrong. Please try again.";
  }
}
