(function(){
const KEY='mgm_pharma_db_v1';
const today=()=>new Date().toISOString().slice(0,10);
const addDays=n=>{let d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
function seed(){return {
 users:[{id:'U001',name:'System Administrator',username:'admin',password:'admin123',role:'Admin',status:'Active',email:'admin@mgmpharma.local',phone:'09XXXXXXXXX',created:today()},{id:'U002',name:'Pharmacy Staff',username:'staff',password:'staff123',role:'Staff',status:'Active',email:'staff@mgmpharma.local',phone:'09XXXXXXXXX',created:today()}],
 categories:['Prescription Medicines','Over-the-Counter','Vitamins & Supplements','First Aid Supplies','Medical Equipment','Personal Care','Other'],
 products:[
 {id:'MED001',name:'Paracetamol 500mg',generic:'Paracetamol',brand:'Biogesic',category:'Over-the-Counter',description:'For temporary relief of fever and mild to moderate pain.',dosage:'500mg tablet',unit:'Tablet',purchase:1.5,price:2.5,qty:240,min:40,supplier:'HealthPlus Distribution',batch:'PCM-2601',manufacture:addDays(-120),expiry:addDays(420)},
 {id:'MED002',name:'Amoxicillin 500mg',generic:'Amoxicillin',brand:'Generic',category:'Prescription Medicines',description:'Antibiotic medicine. Dispense only with a valid prescription.',dosage:'500mg capsule',unit:'Capsule',purchase:5,price:8,qty:18,min:30,supplier:'MedSupply Inc.',batch:'AMX-2512',manufacture:addDays(-180),expiry:addDays(210)},
 {id:'MED003',name:'Vitamin C 500mg',generic:'Ascorbic Acid',brand:'Enervon',category:'Vitamins & Supplements',description:'Vitamin C supplement.',dosage:'500mg tablet',unit:'Tablet',purchase:3,price:5,qty:150,min:35,supplier:'HealthPlus Distribution',batch:'VTC-2602',manufacture:addDays(-60),expiry:addDays(700)},
 {id:'MED004',name:'Cetirizine 10mg',generic:'Cetirizine HCl',brand:'Allerkid',category:'Over-the-Counter',description:'Antihistamine for allergy symptoms.',dosage:'10mg tablet',unit:'Tablet',purchase:2,price:4,qty:12,min:25,supplier:'MedSupply Inc.',batch:'CTZ-2511',manufacture:addDays(-200),expiry:addDays(35)},
 {id:'MED005',name:'Povidone-Iodine 10%',generic:'Povidone-Iodine',brand:'Betadine',category:'First Aid Supplies',description:'Topical antiseptic solution.',dosage:'60ml bottle',unit:'Bottle',purchase:45,price:65,qty:32,min:10,supplier:'CareWell Trading',batch:'PVI-2601',manufacture:addDays(-90),expiry:addDays(900)},
 {id:'MED006',name:'Expired Sample Medicine',generic:'Sample',brand:'Demo',category:'Other',description:'Sample record for expiration alert demonstration.',dosage:'Tablet',unit:'Tablet',purchase:1,price:2,qty:5,min:5,supplier:'CareWell Trading',batch:'EXP-2401',manufacture:addDays(-800),expiry:addDays(-10)}
 ],
 suppliers:[{id:'SUP001',name:'HealthPlus Distribution',contact:'Maria Santos',phone:'09171234567',email:'sales@healthplus.test',address:'Davao City'},{id:'SUP002',name:'MedSupply Inc.',contact:'Juan Reyes',phone:'09181234567',email:'orders@medsupply.test',address:'Davao City'},{id:'SUP003',name:'CareWell Trading',contact:'Ana Cruz',phone:'09191234567',email:'carewell@test.local',address:'Tagum City'}],
 sales:[],stock:[],logs:[],settings:{name:'MGM PHARMA',address:'Davao City, Philippines',phone:'(082) 000-0000',email:'info@mgmpharma.local',currency:'PHP',lowDays:30}
};}
let data;
try{data=JSON.parse(localStorage.getItem(KEY))||seed()}catch(e){data=seed()}
function save(){localStorage.setItem(KEY,JSON.stringify(data))}
if(!localStorage.getItem(KEY)){save()}
window.DB={get data(){return data},save,reset:()=>{data=seed();save()},today,addDays,
 nextId(prefix,list){let n=Math.max(0,...list.map(x=>parseInt(String(x.id||'').replace(/\D/g,''))||0))+1;return prefix+String(n).padStart(3,'0')},
 log(user,action,detail=''){data.logs.unshift({id:this.nextId('LOG',data.logs),user,action,detail,date:new Date().toISOString()});save()},
 addSale(sale){data.sales.unshift(sale);save()},
 export(){return JSON.stringify(data,null,2)},
 import(obj){if(!obj||!Array.isArray(obj.products)||!Array.isArray(obj.users)||!Array.isArray(obj.sales))throw Error('Invalid MGM PHARMA backup file');data=obj;save()}
};
})();