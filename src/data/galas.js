// SAMPLE DATA: replace with real events. Money in USD.
const g=(id,title,cause,city,date,price,seats,goal,raised,img,about)=>({id,title,cause,city,date,price,seats,goal,raised,image:`https://i.ibb.co/${img}`,about})
export const galas=[
g(1,'Gala for Education Excellence','Education','Dhaka','2027-02-13',1020,120,150000,96000,'4gwvdSK/card1.jpg','Funds scholarships and learning programmes in underserved communities.'),
g(2,'Hope and Healing Gala','Mental health','London','2027-03-06',1500,90,120000,41000,'whrQzpj/card2.jpg','Raises awareness and money for mental health support.'),
g(3,'Healthcare Heroes Gala','Health','New York','2027-04-17',2100,150,300000,212000,'LSskKn3/card3.jpg','Honours health workers and equips local hospitals.'),
g(4,'Nature Conservation Gala','Environment','Nairobi','2027-05-22',1205,100,130000,58000,'JQK7JPT/card4.jpg','Backs reforestation and wildlife protection.'),
g(5,'Empowerment Gala for Women','Women','Dhaka','2027-06-12',1075,110,125000,87000,'vZyd0pD/card5.png','Supports education, mentoring and careers for women.'),
g(6,'Community Revitalization Gala','Community','Toronto','2027-09-18',1800,130,200000,64000,'WzBKPL2/card6.jpg','Improves neighbourhoods through housing and local programmes.')]
export const photos=['cL7mVZ2/events1','p22dqWW/events2','z5Qy8Lp/events3','j6W0nGH/events4','9tCXf45/events5','cc0vpM2/events6'].map(p=>`https://i.ibb.co/${p}.jpg`)
