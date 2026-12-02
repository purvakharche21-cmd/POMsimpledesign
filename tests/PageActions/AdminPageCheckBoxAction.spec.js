const { AdminPageCheckBoxObject } = require('../PageObject/AdminPageCheckBoxObject.spec.js');

class AdminPageCheckBoxAction extends AdminPageCheckBoxObject {
  constructor(page, expect) {
    super(page, expect);
  }

  async clickAdmin() {
    await this.AdminTab.click();
  }

  async enterUsername(username) {
    await this.EnterUsername.fill(username);
  }

  async clickSearch() {
    await this.SearchButton.click();
  }

  async selectCheckbox() {
    await this.Checkbox.click();
  }

  async clickDelete() {
    await this.deleteButton.click();
  }

  async confirmDelete() {
    await this.NextDeleteButton.click();
  }

  async verifyDeleteSuccess() {
    await this.expect(this.deleteSuccessMessage).toBeVisible();
  }
}

module.exports = { AdminPageCheckBoxAction };