describe('Arete smoke test', () => {
  it('launches the app and shows the day counter', async () => {
    const dayNumber = $('android=new UiSelector().textStartsWith("Day ")');

    await expect(dayNumber).toBeDisplayed();
  });
});