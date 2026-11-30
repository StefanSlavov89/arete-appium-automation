describe('Arete smoke test', () => {
  it('launches the app and shows the day counter', async () => {
    const dayNumber = $('id=today-day-number');

    await expect(dayNumber).toBeDisplayed();
  });
});