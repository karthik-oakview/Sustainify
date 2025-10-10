import React, { useState, useRef, useEffect } from "react";
import { 
  View, 
  TextInput, 
  Button, 
  Text, 
  ScrollView, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform, 
  TouchableWithoutFeedback, 
  Keyboard 
} from "react-native";
import { sendMessageToChatbot } from "../../lib/appwrite";

// Chat screen,  calls "sendMessageToChatbot"  from Appwrite to call openAPI for chat support

export default function ChatScreen() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const scrollViewRef = useRef(null);

  const handleSend = async () => {
    if (!input.trim()) return;

    const timestamp = new Date();
    setMessages((prev) => [...prev, { sender: "You", text: input, time: timestamp }]);
    const botReply = await sendMessageToChatbot(input);
    setMessages((prev) => [...prev, { sender: "EcoBot", text: botReply, time: new Date() }]);

    setInput("");
  };

  // Auto-scroll
  useEffect(() => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  // Format time as HH:MM
  const formatTime = (date) => {
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    return `${hours}:${minutes}`;
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.container}>
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ padding: 12, paddingBottom: 20 }}
            ref={scrollViewRef}
            keyboardShouldPersistTaps="handled"
          >
            {messages.map((msg, idx) => {
              const isUser = msg.sender === "You";
              return (
                <View
                  key={idx}
                  style={[
                    styles.messageContainer,
                    isUser ? styles.userMessage : styles.botMessage
                  ]}
                >
                  <Text style={styles.senderLabel}>{msg.sender} • {formatTime(msg.time)}</Text>
                  <Text style={[styles.messageText, isUser ? styles.userText : styles.botText]}>
                    {msg.text}
                  </Text>
                </View>
              );
            })}
          </ScrollView>

          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={input}
              onChangeText={setInput}
              placeholder="Type your message..."
              multiline
            />
            <Button title="Send" onPress={handleSend} />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  messageContainer: {
    maxWidth: "75%",
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginVertical: 4,
    borderRadius: 16,
  },
  userMessage: {
    backgroundColor: "#4CAF50",
    alignSelf: "flex-end",
    borderBottomRightRadius: 0,
  },
  botMessage: {
    backgroundColor: "#e0e0e0",
    alignSelf: "flex-start",
    borderBottomLeftRadius: 0,
  },
  senderLabel: {
    fontSize: 12,
    color: "#555",
    marginBottom: 2,
  },
  messageText: {
    fontSize: 18,
    lineHeight: 22,
  },
  userText: {
    color: "#fff",
  },
  botText: {
    color: "#000",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderTopWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 25,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginRight: 8,
    backgroundColor: "#fff",
    fontSize: 16,
  },
});
