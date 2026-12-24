import {test, expect} from '@playwright/test';
import commonurl from '../utils/commonurl.json';
import data from '../testdata/login.json';
import { loginpage } from '../testpom/loginpage.js';

test('Login Test', async ({page}) => {
    const url = commonurl.baseurl;
    const { username, password } = data[0];
    const loginPage = new loginpage(page);
    await page.goto(url);
    await loginPage.login(username, password);
    await expect(loginPage.loginButton).toBeHidden();
    await page.context().storageState({ path: 'session.json' });
});

