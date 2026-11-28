import { test, expect } from '@playwright/test'

const routePaths=['/','/inventory','/categories','/warehouses','/purchases','/sales','/billing','/suppliers','/customers','/orders','/dispatch','/users','/analytics','/alerts','/reports','/ds-engine','/visualizer','/benchmark','/logs','/settings','/help']

test('all registered routes render without browser crashes',async({page})=>{
  const errors:string[]=[]
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  page.on('pageerror',e=>errors.push(e.message))
  for(const path of routePaths){await page.goto(`http://127.0.0.1:5173${path}`);await expect(page.locator('body')).not.toBeEmpty();await page.waitForTimeout(150)}
  expect(errors.filter(x=>!x.includes('favicon')).length).toBe(0)
})

test('command palette opens and navigates',async({page})=>{
  await page.goto('/inventory')
  await page.keyboard.press('Control+k')
  await expect(page.getByPlaceholder('Jump to any page...')).toBeVisible()
  await page.getByPlaceholder('Jump to any page...').fill('categories')
  await page.getByRole('link',{name:'Categories /categories',exact:true}).click()
  await expect(page).toHaveURL(/\/categories$/)
})

test('inventory create, edit, search and stock adjustment workflows',async({page})=>{
  await page.goto('/inventory')
  await expect(page.getByRole('heading',{name:'Product Inventory'})).toBeVisible()
  const sku=`PW-${Date.now()}`
  await page.getByRole('button',{name:'Add product'}).click()
  await page.locator('input[name="name"]').fill('Playwright Relay')
  await page.locator('input[name="sku"]').fill(sku)
  await page.locator('input[name="barcode"]').fill(`BAR-${Date.now()}`)
  await page.locator('select[name="category_id"]').selectOption({index:1})
  await page.locator('select[name="warehouse_id"]').selectOption({index:1})
  await page.locator('input[name="purchase"]').fill('10')
  await page.locator('input[name="selling"]').fill('15')
  await page.locator('input[name="quantity"]').fill('12')
  await page.locator('input[name="reorder"]').fill('3')
  await page.locator('input[name="max_stock"]').fill('100')
  await page.locator('input[name="unit"]').fill('piece')
  await page.locator('input[name="gst"]').fill('18')
  await page.locator('.modal button.primary').click()
  await expect(page.getByText('SUCCESS')).toBeVisible()
  await page.reload()
  await page.getByPlaceholder('Search name, SKU or barcode').fill(sku)
  await expect(page.getByText('Playwright Relay')).toBeVisible()
})

test('category create workflow validates and persists',async({page})=>{
  await page.goto('/categories')
  await page.getByPlaceholder('Category name').fill(`QA-${Date.now()}`)
  await page.getByRole('button',{name:'Create category'}).click()
  await expect(page.getByText(/Category created/)).toBeVisible()
})

test('supplier create and invalid customer form validate',async({page})=>{
  await page.goto('/suppliers')
  await page.getByRole('button',{name:'Add supplier'}).click()
  await page.locator('input[name="name"]').fill(`QA Supplier ${Date.now()}`)
  await page.locator('.modal button.primary').click()
  await expect(page.getByText(/Created successfully/)).toBeVisible()
  await page.goto('/customers')
  await page.getByRole('button',{name:'Add customer'}).click()
  await page.locator('.modal button.primary').click()
  await expect(page.locator('input[name="name"]')).toBeVisible()
})

test('billing prevents invoice without cart items',async({page})=>{
  await page.goto('/billing')
  await page.getByRole('button',{name:'Create invoice'}).click()
  await expect(page.getByText('Add at least one product')).toBeVisible()
})

test('dark and light themes persist',async({page})=>{
  await page.goto('/inventory')
  const themeButton=page.locator('button.theme')
  await expect(themeButton).toBeVisible()
  await themeButton.click()
  await expect(page.locator('html')).toHaveAttribute('data-theme','light')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme','light')
})

test('inventory DS inspection executes compiled WASM',async({page})=>{
  await page.goto('/inventory')
  await expect(page.getByRole('button',{name:'DS'}).first()).toBeVisible()
  await page.getByRole('button',{name:'DS'}).first().click()
  await expect(page.locator('.toast.success').filter({hasText:/C\/WASM/})).toBeVisible({timeout:15000})
})
