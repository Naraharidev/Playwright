// page.getByRole() to locate by explicit and implicit accessibility attributes.
// page.getByText() to locate by text content.
// page.getByLabel() to locate a form control by associated label's text.
// page.getByPlaceholder() to locate an input by placeholder.
// page.getByAltText() to locate an element, usually image, by its text alternative.
// page.getByTitle() to locate an element by its title attribute.
// page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).
//all above methods return the "Locator" object.
//DOM- document object model



import {test,expect, Locator} from "@playwright/test"

test("playwright locators",async({page})=>{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/')

    //page.getByAltText()-when your element support alt text such as img and area elements.
   /* const logo:Locator=page.getByAltText('nopCommerce demo store')
    await expect(logo).toBeVisible()*/
    //when we have to use 'await'-> the statement return a promise or making some action in element.

    //page.getByText()- find an element by the text it contains. You can match by a substring, exact string.
    //use this locator to find non interactive elements like div,span,p etc.
    
    // const text:Locator=page.getByText('Welcome to our store')
    // await expect(text).toBeVisible();
    // combine above to lines and use below line
    await expect(page.getByText('Practice Page')).toBeVisible()
  
    //page.getByRole()- Locating by role (role is not an attribute)
    //prefer for interactive elements like buttons, checkboxes, links, lists, headings, tables etc.
 //    await page.getByRole('checkbox', { name: 'Option1' }).check();
 //  await expect(page.getByRole("heading",{name:'Register'})).toBeVisible() //you can also use getByText()

    // const checkboxes = page.getByRole('checkbox');
    // await expect(checkboxes.first()).toBeVisible();
    // await checkboxes.nth(0).check();
    // await expect(checkboxes.nth(0)).toBeChecked();

    await page.getByRole('checkbox').nth(0).check();

    //page.getByLabel()- locate form control by label's text
    //when to use: Ideal for form fields with visible lables.
   /*await page.getByLabel('First name:').fill("john")
   await page.getByLabel('Last name:').fill("Kenedy")
   await page.getByLabel('Email:').fill("john@gmail.com")*/

   //page.getByPlaceholder()- Finds element with a given placeholder text.
   //Best for inputs without a label but having a placeholder

   await page.getByPlaceholder('Type to Select Countries').fill("India")

    //page.getByTitle() to locate an element by its title attribute.
    //when to use: when your element has a meaningful title attribute.
    await expect(page.getByTitle("Home page link")).toHaveText("Home")
    await expect(page.getByTitle("HyperText Markup Language")).toHaveText("HTML")

    //page.getByTestId() Locate an element based on its data-testid attribute (other attributes can be config)
    //when to use: when text or role-based locators are unstable or not suitable.
    //you can modify the testId attribute in playwright.config.ts

    await expect(page.getByTestId("profile-email")).toHaveText("abc@gmail.com")
    await expect(page.getByTestId("profile-name")).toHaveText("John Doe")


    
})