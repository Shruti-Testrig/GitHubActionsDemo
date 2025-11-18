import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
//let url = 'https://www.saucedemo.com/'
let usernameid = 'id=user-name'


// create group of test 
test.describe('My Tests', () => {
  let login: LoginPage;
 
//create hooks 
test.beforeEach(async ({ page }) => {
    login = new LoginPage(page)    
    await login.goto();            
  });

//Create array for username and password for data - driven approach
const users = [
  { username: 'standard_user', password: 'secret_sauce' },
  { username: 'locked_out_user', password: 'secret_sauce' },
  { username: 'problem_user', password: 'secret_sauce' },
];

test.describe('Data-driven login tests', () => {
  for (const user of users) {

    test.only(`Login test for ${user.username} @smoke`, async ({ page }) => {
  //let login = new LoginPage(page);
  await login.goto();
  //await login.login('standard_user', 'secret_sauce');
  await login.login(user.username, user.password);
  //await page.pause();
  //await expect(page).toHaveURL(/inventory/);

if (user.username === 'locked_out_user') {

        const err = page.locator('//div[@class="error-message-container error"]');
        await expect(err).toContainText('Epic sadface: Sorry, this user has been locked out.');
      } else {
        await expect(page.locator('.inventory_list')).toBeVisible();
      }
  });
}
});

test('add the product into the card',async({page})=>{

    await page.locator(usernameid).fill('standard_user');
    await page.locator('id=password').fill('secret_sauce');
    await page.locator('id=login-button').click();

    await page.locator('//button[@id="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('//div[@id="shopping_cart_container"]').click();


    const products = page.locator('//div[@class="cart_item"]');

  const count = await products.count(); // number of matching elements
  console.log('Number of products:', count);

  
  for (let i = 0; i < count; i++) {
    const productName = await products.nth(i).textContent();
    console.log(`Product ${i}:`, productName);
  }
})
})
