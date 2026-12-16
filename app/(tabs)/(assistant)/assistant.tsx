import { useEffect, useRef, useState } from "react";
import {
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated from "react-native-reanimated";

import { useAuth } from "@/src/auth/AuthProvider";
import { Composer } from "@/src/components/chat/Composer";
import { MessageBubble } from "@/src/components/chat/MessageBubble";
import { useTabEnter } from "@/src/components/motion/useTabEnter";
import { useI18n } from "@/src/i18n/LanguageProvider";
import { Bone, SkeletonGroup } from "@/src/components/skeleton/Skeleton";
import { useTabBarSpace } from "@/src/components/tabBarSpace";
import { assistantService } from "@/src/services";
import {
  AssistantUnavailableError,
  ChatMessage,
} from "@/src/services/assistant";
import { radius, spacing, typography } from "@/src/theme/tokens";
import { useTheme } from "@/src/theme/useTheme";

let nextId = 0;
const newId = () => `m${(nextId += 1)}`;

export default function AssistantScreen() {
  const theme = useTheme();
  const { t } = useI18n();
  const enter = useTabEnter("(assistant)");
  const barSpace = useTabBarSpace();
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  // com o teclado aberto a barra fica atrás dele, e o campo encosta no teclado
  useEffect(() => {
    const ios = Platform.OS === "ios";
    const show = Keyboard.addListener(ios ? "keyboardWillShow" : "keyboardDidShow", () => setKeyboardOpen(true));
    const hide = Keyboard.addListener(ios ? "keyboardWillHide" : "keyboardDidHide", () => setKeyboardOpen(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  const listRef = useRef<FlatList<ChatMessage>>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const { sessionKey } = useAuth();
  const currentSession = useRef(sessionKey);

  // a conversa é de quem estava na sessão
  useEffect(() => {
    currentSession.current = sessionKey;
    setMessages([]);
    setPending(false);
  }, [sessionKey]);

  async function send(raw: string) {
    const text = raw.trim();
    if (!text || pending) return;

    const userMessage: ChatMessage = { id: newId(), role: "user", text };
    const history = [...messages, userMessage];
    setMessages(history);
    setInput("");
    setPending(true);
    const startedIn = sessionKey;
    // resposta que chega depois da troca de usuário é descartada
    const stale = () => currentSession.current !== startedIn;

    try {
      const reply = await assistantService.sendMessage(messages, text);
      if (stale()) return;
      setMessages([...history, { id: newId(), role: "assistant", text: reply }]);
    } catch (error) {
      if (stale()) return;
      const text =
        error instanceof AssistantUnavailableError
          ? t.assistant.errors[error.reason]
          : t.assistant.genericError;
      setMessages([
        ...history,
        { id: newId(), role: "assistant", text, isError: true },
      ]);
    } finally {
      if (!stale()) setPending(false);
    }
  }

  return (
    <Animated.View style={[styles.container, { backgroundColor: theme.background }, enter]}>
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={[styles.container, { paddingBottom: keyboardOpen ? 0 : barSpace }]}
    >
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(message) => message.id}
        contentInsetAdjustmentBehavior="automatic"
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.list}
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
        renderItem={({ item }) => <MessageBubble message={item} />}
        ListEmptyComponent={
          <View style={styles.intro}>
            <Text style={[styles.introTitle, { color: theme.textPrimary }]}>
              {t.assistant.title}
            </Text>
            <Text style={[styles.introText, { color: theme.textSecondary }]}>
              {t.assistant.text}
            </Text>
            <Text style={[styles.introNote, { color: theme.textSecondary }]}>
              {t.assistant.note}
            </Text>
            <View style={styles.suggestions}>
              {t.assistant.suggestions.map((suggestion) => (
                <Pressable
                  key={suggestion}
                  onPress={() => send(suggestion)}
                  accessibilityRole="button"
                  style={[
                    styles.suggestion,
                    { backgroundColor: theme.surface },
                  ]}
                >
                  <Text style={[styles.suggestionText, { color: theme.textPrimary }]}>
                    {suggestion}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        }
        ListFooterComponent={
          pending ? (
            <SkeletonGroup style={styles.pending}>
              <Bone style={styles.pendingLine} />
              <Bone style={styles.pendingShort} />
            </SkeletonGroup>
          ) : undefined
        }
      />

      <Composer
        value={input}
        onChange={setInput}
        onSend={() => send(input)}
        disabled={pending}
      />
    </KeyboardAvoidingView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    flexGrow: 1,
    padding: spacing.lg,
    gap: spacing.md,
  },
  intro: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: spacing.sm,
    paddingVertical: spacing.xxl,
  },
  introTitle: {
    ...typography.title,
  },
  introText: {
    ...typography.body,
    textAlign: "center",
  },
  introNote: {
    ...typography.caption,
    textAlign: "center",
  },
  suggestions: {
    alignSelf: "stretch",
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  suggestion: {
    borderRadius: radius.lg,
    borderCurve: "continuous",
    padding: spacing.lg,
  },
  suggestionText: {
    ...typography.body,
  },
  pending: {
    flex: 0,
    width: "82%",
    gap: spacing.sm,
  },
  pendingLine: {
    height: 16,
  },
  pendingShort: {
    width: "60%",
    height: 16,
  },
});
