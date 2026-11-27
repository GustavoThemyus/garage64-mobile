import { env, hasApi, hasSupabase } from "../config/env";
import { getAccessToken } from "../supabase/client";
import {
  AssistantService,
  createHttpAssistantService,
  offlineAssistantService,
} from "./assistant";

// A API exige uma sessão do Supabase pra contar o limite de uso, então sem as duas configurações o chat fica offline.
export const assistantService: AssistantService =
  hasApi && hasSupabase
    ? createHttpAssistantService(env.apiUrl, getAccessToken)
    : offlineAssistantService;
