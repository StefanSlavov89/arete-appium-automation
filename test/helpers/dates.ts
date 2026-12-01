const MS_PER_DAY = 86_400_000

export interface DeviceDate {
  year: number;
  month: number;
  day: number;
}

export async function getDeviceDate(): Promise<DeviceDate> {
  const initialDate = await driver.execute('mobile: getDeviceTime', { format: 'YYYY-MM-DD' }) as string
  const date = initialDate.split("-").map(Number)
  const [year, month, day] = date
  return {year, month, day}
}

export interface DateObject {
  year: number;
  dayNumber: number;
  totalDays: number;
  daysLeft: number;
  percent: number;
  daysLeftText: string;
}

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
}

export function calculateDateInfo({year, month, day}: DeviceDate): DateObject {
  const totalDays = isLeapYear(year) ? 366 : 365

  const today = Date.UTC(year, month - 1, day) //January is considered month 0, so we subtract 1 to provide the proper data to Date.UTC()
  const jan1 = Date.UTC(year, 0, 1)
  const msSinceJan1 = today - jan1
  const dayNumber = (msSinceJan1 / MS_PER_DAY) + 1 // Jan 1 is 0 days after Jan 1, but it's day 1 of the year, adding +1 to make it day 1 of the year

  const daysLeft = totalDays - dayNumber

  const percent = Math.round((dayNumber / totalDays) * 100)

  let daysLeftText: string;

  if (daysLeft === 0) {
    daysLeftText = `Last day of ${year}. Make it count.`
  } else if (daysLeft === 1) {
    daysLeftText = `1 day left until ${year + 1}.`
  } else {
    daysLeftText = `${daysLeft} days left until ${year + 1}.`
  }

  return {year, dayNumber, totalDays, daysLeft, percent, daysLeftText};
}
