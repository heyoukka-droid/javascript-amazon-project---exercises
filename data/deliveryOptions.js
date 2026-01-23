import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

export const deliveryOptions = [{
  id: '1',
  deliveryDays: 7,
  priceCents: 0
}, 
{
  id: '2',
  deliveryDays: 3,
  priceCents: 499
}, 
{
  id: '3',
  deliveryDays: 1,
  priceCents: 999
}];


export function getDeliveryOption(deliveryOptionId){
  let deliveryOption;

  deliveryOptions.forEach((option) => {
    if (option.id === deliveryOptionId)
    {
      deliveryOption = option;
    }
  });

  return deliveryOption || deliveryOptions[0];
}


/* v  takes delivery days & adds weekends */
export function calculateDeliveryOption(deliveryOption){
  const today = dayjs();
  let totalDays = deliveryOption.deliveryDays;
  let day = today;
  
  function isWeekend(today){
    for (let i = 0; i < totalDays; i++)
    {
      day = day.add(1, 'd');
      console.log(day)
      if (day.format('dddd') === 'Saturday' || day.format('dddd') === 'Sunday')
      {
        totalDays += 1
        console.log('weekedn')
      }
    }
  }
  isWeekend(today);

  const deliveryDate = today.add(totalDays, 'days');
  const dateString = deliveryDate.format('dddd, MMMM D')
  return dateString;
}