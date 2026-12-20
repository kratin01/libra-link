// A small, read-only selection for when the hosted catalogue is offline.
const samples=[
 ["The Time Machine","H. G. Wells","Science fiction","A traveller heads into the distant future and meets two societies with a shared past."],
 ["Emma","Jane Austen","Fiction","A young matchmaker in a small English town struggles to read the room."],
 ["The Secret Garden","Frances Hodgson Burnett","Classics","A locked garden draws three children into an unlikely friendship."],
 ["Treasure Island","Robert Louis Stevenson","Adventure","A map leads Jim Hawkins across the sea in search of buried treasure."],
 ["A Room with a View","E. M. Forster","Fiction","A trip to Florence changes the course of Lucy Honeychurch’s life."],
 ["Little Women","Louisa May Alcott","Classics","Four sisters find different paths through a changing world."],
 ["Black Beauty","Anna Sewell","Classics","A horse tells his story, from his first pasture to the streets of London."],
 ["The Moonstone","Wilkie Collins","Mystery","A missing jewel brings a household under scrutiny."]
];

export const classics = samples.map(([bookTitle, authorName, category, bookDescription], i) => {
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="240" height="340"><rect width="240" height="340" fill="'+['#133d41','#984529','#466141','#23395b','#67405a','#4b372a','#335968','#604234'][i]+'"/><rect x="10" y="10" width="220" height="320" stroke="#e2c795" fill="none"/>'+Array.from({length:6},(_,n)=>'<circle cx="'+(88+n*13)+'" cy="135" r="55" stroke="#f9dbab" fill="none"/>').join('')+'<text text-anchor="middle" x="120" y="252" font-size="18" fill="#f9e6c7" font-family="serif">'+bookTitle+'</text><text text-anchor="middle" x="120" y="285" font-size="11" fill="#f9e6c7">CLASSICS</text></svg>';
  return {
    _id: "classic-" + (i + 1), bookTitle, authorName, category, bookDescription,
    imageURL: "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg)
  };
});
