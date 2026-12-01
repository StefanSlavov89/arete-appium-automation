class TabBar {
  get today() {
    return $('id=tab-today')
  }

  get myQuotes() {
    return $('id=tab-quotes')
  }

  get settings() {
    return $('id=tab-settings')
  }

  async openToday() {
    await this.today.click()
  }

  async openMyQuotes() {
    await this.myQuotes.click()
  }

  async openSettings() {
    await this.settings.click()
  }
}

export default new TabBar();
