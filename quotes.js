const userName = "Kellys";

const disciplineQuotes = [
  `${userName}, life is the best teacher of all. Today’s lesson is discipline.`,
  `${userName}, happiness from money is short lived. Control beats excitement.`,
  `${userName}, the rich don’t work for money. They make money work for them.`,
  `${userName}, financial literacy is more important than income.`,
  `${userName}, go for assets. Avoid liabilities that lose value once you walk out of the store.`,
  `${userName}, more cash without discipline only increases spending.`,
  `${userName}, learning to make money and learning to manage it are two different courses.`,
  `${userName}, buy income-producing assets, not status items.`,
  `${userName}, mind your own business. Don’t spend your whole life working for someone else.`,
  `${userName}, real assets generate income without your presence.`,
  `${userName}, when cash grows, that’s when luxury makes sense — not before.`,
  `${userName}, the rich understand taxes. The poor celebrate paying them.`,
  `${userName}, winning today means stopping. Discipline grows capital.`
];

function getDailyQuote() {
  const day = new Date().toDateString();
  const index = day.length % disciplineQuotes.length;
  return disciplineQuotes[index];
}
