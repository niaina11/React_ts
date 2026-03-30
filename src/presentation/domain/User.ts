export class User {
  password: any;
  username: any;
  commune: any;
  constructor(username: any, password: any, commune: any) {
    this.username = username;
    this.password = password;
    this.commune = commune;
  }

  validate() {
    if (!this.username || !this.password || !this.commune) {
      throw new Error("Username, password, and commune are required.");
    }
    // Autres règles de validation
  }
}