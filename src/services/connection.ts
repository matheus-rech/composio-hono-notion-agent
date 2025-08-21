import { Composio } from '@composio/core';

export interface ConnectionExistsResult {
  exists: boolean;
  connection_id: string | null;
}

export interface ConnectionCreateResult {
  connection_id: string;
  redirect_url: string;
}

export interface ConnectionStatusResult {
  status: string;
  connection_id: string;
}

export class ConnectionService {
  constructor(private composio: Composio) {}

  async checkConnectionExists(userId: string): Promise<ConnectionExistsResult> {
    const connections = await this.composio.connectedAccounts.list({
      userIds: [userId]
    });

    const gmailConnection = connections.items.find(
      (conn: any) => conn.toolkit?.slug === 'gmail' && conn.status === 'ACTIVE'
    );

    return {
      exists: !!gmailConnection,
      connection_id: gmailConnection?.id || null
    };
  }

  async createConnection(userId: string, authConfigId: string): Promise<ConnectionCreateResult> {
    const connectionRequest = await this.composio.connectedAccounts.initiate(
      userId,
      authConfigId
    );

    return {
      connection_id: connectionRequest.id,
      redirect_url: connectionRequest.redirectUrl || ''
    };
  }

  async getConnectionStatus(connectionId: string): Promise<ConnectionStatusResult> {
    const connection = await this.composio.connectedAccounts.get(connectionId);

    return {
      status: connection.status,
      connection_id: connection.id
    };
  }
}