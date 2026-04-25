const { test, expect, request } = require('@playwright/test')
const { APIUtils } = require('./utils/APIUtils')
const { POManager } = require('../pages/POManager')
const datafiles = JSON.parse(
  JSON.stringify(require('../tests/utils/datafiles.json'))
)

const payLoad = { userEmail: 'anshika@gmail.com', userPassword: 'Iamking@000' }
const orderPayload = {
  productName: '',
  minPrice: null,
  maxPrice: null,
  productCategory: [],
  productSubCategory: [],
  productFor: []
}

let response
let apireq
let apiUtils

test.beforeAll(async () => {

  apireq = await request.newContext()
  apiUtils = new APIUtils(apireq, payLoad)

  response = await apiUtils.CreateOrder(orderPayload)
})

test('first test', async ({ page }) => {
  const poManager = new POManager(page)

  await page.addInitScript(value => {
    window.localStorage.setItem('token', value)
  }, response.token)

  console.log(response.token)

  await page.goto('https://rahulshettyacademy.com/client')

  await page.waitForLoadState('networkidle')

  await page.locator('.card-body b').first().waitFor()

  const dashboard = poManager.getDashboardPage()
  console.log(datafiles.productName)

  await dashboard.searchProduct(datafiles.productName)

await expect(page.locator('button[routerlink="/dashboard/cart"] label')).toBeVisible();
 
await expect(page.locator('button[routerlink="/dashboard/cart"] label')).toHaveText('1');


})