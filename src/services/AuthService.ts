class AuthService {
  private currentUser: UserAccount | null = null;

  async getCurrentUser(): Promise<UserAccount | null> {
    return this.currentUser;
  }

  async login(email: string): Promise<UserAccount> {
    this.currentUser = {
      id: 'usr_101',
      email,
      username: email.split('@')[0] || 'tiktok_creator',
    };
    return this.currentUser;
  }

  async logout(): Promise<void> {
    this.currentUser = null;
  }
}

export default new AuthService(); // Singleton Instance Export
