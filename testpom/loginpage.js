export class loginpage{

    constructor(page){
    this.page = page;
    this.usernameinput = page.getByRole('textbox', { name: 'Email Address' });
    this.passwordinput = page.getByRole('textbox', { name: 'Enter password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
}

    async enterUsername(username) {
    await this.usernameinput.fill(username);

    }
    async enterPassword(password){
        await this.passwordinput.fill(password);
    }

    async clickLoginButton(){
        await this.loginButton.click();
    }

async login(username, password){
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLoginButton();

}
}