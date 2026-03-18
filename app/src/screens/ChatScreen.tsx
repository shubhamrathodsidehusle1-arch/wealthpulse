import React, { useState, useRef, useEffect } from 'react';
import { View, FlatList, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { Text, TextInput, IconButton, useTheme, Appbar, Surface } from 'react-native-paper';
import { useStore } from '../store/useStore';
import { ChatMessage } from '../types';

// Sample AI responses for demo
const sampleResponses = [
  "Based on your spending patterns, I'd recommend setting aside $500 more for your emergency fund. You can do this by reducing dining out expenses by just $50 per week.",
  "Great question! Your current savings rate of 20% is excellent. For your goal of buying a house in 3 years, you might want to consider opening a high-yield savings account to maximize returns.",
  "I noticed you've been spending more on entertainment lately. Would you like me to help you create a budget for that category?",
  "Your cash flow looks healthy for the next 30 days. I predict you'll have about $3,200 available by mid-April, which is great progress toward your Japan trip goal!",
  "That's a smart question. I'd recommend paying off high-interest credit card debt before investing. The guaranteed 20%+ return from eliminating debt interest beats most investment returns.",
];

export const ChatScreen: React.FC = () => {
  const theme = useTheme();
  const { chatMessages, addChatMessage, clearChat } = useStore();
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputText.trim(),
      timestamp: new Date(),
    };

    addChatMessage(userMessage);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const randomResponse = sampleResponses[Math.floor(Math.random() * sampleResponses.length)];
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: randomResponse,
        timestamp: new Date(),
      };
      addChatMessage(aiMessage);
      setIsTyping(false);
    }, 1500);
  };

  const renderMessage = ({ item }: { item: ChatMessage }) => {
    const isUser = item.role === 'user';
    
    return (
      <View style={[
        styles.messageContainer,
        isUser ? styles.userMessage : styles.aiMessage
      ]}>
        {!isUser && (
          <View style={[styles.avatar, { backgroundColor: theme.colors.primary }]}>
            <Text style={styles.avatarText}>AI</Text>
          </View>
        )}
        <View style={[
          styles.messageBubble,
          isUser 
            ? { backgroundColor: theme.colors.primary }
            : { backgroundColor: theme.colors.surfaceVariant }
        ]}>
          <Text style={[
            styles.messageText,
            { color: isUser ? 'white' : theme.colors.onSurface }
          ]}>
            {item.content}
          </Text>
        </View>
        {isUser && (
          <View style={[styles.avatar, { backgroundColor: '#4CAF50' }]}>
            <Text style={styles.avatarText}>You</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Appbar.Header style={{ backgroundColor: theme.colors.surface }}>
        <Appbar.Content 
          title="AI Financial Coach" 
          titleStyle={styles.appTitle}
          subtitle="Ask me anything about your finances"
        />
        <Appbar.Action icon="delete-outline" onPress={clearChat} />
      </Appbar.Header>

      <KeyboardAvoidingView 
        style={styles.chatContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <FlatList
          ref={flatListRef}
          data={chatMessages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          contentContainerStyle={styles.messagesList}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text variant="headlineSmall" style={{ marginBottom: 8 }}>
                💰
              </Text>
              <Text variant="titleMedium" style={{ fontWeight: '600', marginBottom: 4 }}>
                Your AI Financial Coach
              </Text>
              <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center' }}>
                Ask me about budgeting, saving, investing, or any financial question!
              </Text>
              <View style={styles.suggestions}>
                {[
                  "How can I save more this month?",
                  "Is my emergency fund enough?",
                  "Help me create a budget"
                ].map((suggestion, index) => (
                  <Surface 
                    key={index} 
                    style={styles.suggestionChip}
                    onTouchEnd={() => setInputText(suggestion)}
                  >
                    <Text variant="bodySmall">{suggestion}</Text>
                  </Surface>
                ))}
              </View>
            </View>
          }
        />

        {isTyping && (
          <View style={styles.typingIndicator}>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              AI is typing...
            </Text>
          </View>
        )}

        <View style={styles.inputContainer}>
          <TextInput
            value={inputText}
            onChangeText={setInputText}
            placeholder="Ask a financial question..."
            mode="outlined"
            style={styles.input}
            outlineStyle={styles.inputOutline}
            dense
            onSubmitEditing={handleSend}
          />
          <IconButton
            icon="send"
            mode="contained"
            onPress={handleSend}
            disabled={!inputText.trim()}
            style={styles.sendButton}
          />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  appTitle: {
    fontWeight: '700',
  },
  chatContainer: {
    flex: 1,
  },
  messagesList: {
    padding: 16,
    paddingBottom: 8,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'flex-end',
  },
  userMessage: {
    justifyContent: 'flex-end',
  },
  aiMessage: {
    justifyContent: 'flex-start',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '700',
  },
  messageBubble: {
    maxWidth: '75%',
    padding: 12,
    borderRadius: 16,
    marginHorizontal: 8,
  },
  messageText: {
    lineHeight: 20,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 32,
  },
  suggestions: {
    marginTop: 24,
    gap: 8,
  },
  suggestionChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    elevation: 1,
  },
  typingIndicator: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  input: {
    flex: 1,
    backgroundColor: 'white',
  },
  inputOutline: {
    borderRadius: 24,
  },
  sendButton: {
    marginLeft: 8,
  },
});
