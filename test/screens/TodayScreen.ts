class TodayScreen {
  get date() {
    return $('id=today-date')
  }

  get dayNumber() {
    return $('id=today-day-number')
  }

  get daysLeft() {
    return $('id=today-days-left');
  }

  get progressPercent() {
    return $('id=today-progress-percent');
  }

  get yearDots() {
    return $('id=today-year-dots');
  }

  get quoteText() {
    return $('id=today-quote-text');
  }

  get quoteAuthor() {
    return $('id=today-quote-author');
  }

  async waitForDisplayed() {
    await this.dayNumber.waitForDisplayed();
  }
}

export default new TodayScreen();
