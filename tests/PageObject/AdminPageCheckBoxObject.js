const { BaseClass } = require('../BaseLibrary/BaseClass.js');


class AdminPageCheckBoxObject extends BaseClass {
  constructor(page, expect) {
    super(page, expect);

    this.AdminTab = this.page.locator("//span[text()='Admin']//parent::a");
    this.EnterUsername = this.page.locator("//label[normalize-space()='Username']/parent::div/following-sibling::div//input");
    this.SearchButton = this.page.locator("//button[contains(normalize-space(),'Search')]");
    this.Checkbox = this.page.locator("//div[@class='oxd-table-card'][.//div[text()='Purva_Kharche']]//div[@class='oxd-checkbox-wrapper']//label");
    this.deleteButton = this.page.locator("//button[@class='oxd-button oxd-button--medium oxd-button--label-danger orangehrm-horizontal-margin']");
    this.NextDeleteButton = this.page.locator("//button[normalize-space()='Yes, Delete']");
    this.deleteSuccessMessage = this.page.locator("//p[contains(normalize-space(),'Successfully Deleted')]");
  }

}

module.exports = { AdminPageCheckBoxObject };
