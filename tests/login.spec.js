import {test, expect} from '@playwright/test';
import commonurl from '../utils/commonurl.json';
//import data from '../testdata/login.json';
import { loginpage } from '../testpom/loginpage.js';

test('Login Test', async ({page}) => {

    const url = commonurl.baseurl;
    const username = process.env.TEST_USERNAME;
    const password = process.env.TEST_PASSWORD;

    const loginPage = new loginpage(page);
    await page.goto(url);
    await loginPage.login(username, password);

    await page.waitForTimeout(10000);
    await page.context().storageState({path:'session.json'});
});

