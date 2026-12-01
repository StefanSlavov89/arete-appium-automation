import { getDeviceDate, calculateDateInfo, type DateObject  } from "../helpers/dates.js";
import TabBar from "../screens/TabBar.js";
import TodayScreen from "../screens/TodayScreen.js";

describe('Today screen', () => {
  let dateData: DateObject;

  before('Opens the Today screen', async () => {
    await TabBar.openToday()
    await TodayScreen.waitForDisplayed()

    dateData = calculateDateInfo(await getDeviceDate())
  })

  it('shows the correct day number', async () => {
    await expect(TodayScreen.dayNumber).toHaveText(`Day ${dateData.dayNumber}`)
  })

  it('shows the correct days left', async () => {
    await expect(TodayScreen.daysLeft).toHaveText(`of ${dateData.year} · ${dateData.daysLeftText}`)
  })

  it('shows the correct percentage for yearly progress', async () => {
    await expect(TodayScreen.progressPercent).toHaveText(`${dateData.percent}%`)
  })

  it('shows the year dots', async () => {
    await expect(TodayScreen.yearDots).toHaveAttribute('content-desc', `${dateData.dayNumber} of ${dateData.totalDays} days lived this year`)
  })

  it('shows a quote with an author', async () => {
    // The quote changes every day, so check the format instead of the exact text.
    // The "s" flag lets "." also match line breaks, in case a quote spans several lines.
    await expect(TodayScreen.quoteText).toHaveText(expect.stringMatching(/^“.+”$/s))
    await expect(TodayScreen.quoteAuthor).toHaveText(expect.stringMatching(/^— .+$/))
  })
})