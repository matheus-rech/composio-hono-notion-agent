export interface ConnectionExistsRequest {
  user_id: string;
}

export interface ConnectionCreateRequest {
  user_id: string;
  auth_config_id: string;
}

export interface ConnectionStatusRequest {
  user_id: string;
  connection_id: string;
}

export interface AgentRequest {
  user_id: string;
  prompt: string;
}

export interface NotionCreateTemplateRequest {
  user_id: string;
  template_name: string;
  parent_page_id: string;
  custom_title?: string;
}

export interface NotionGetTemplatesRequest {
  user_id: string;
}