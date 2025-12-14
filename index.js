// Q1

const paths = require("path")

function current() {
        console.log("File path --> "+__filename)
        console.log("Directory --> "+__dirname) 
}
current()

// Q2

function pa(pa){
     console.log(paths.basename(pa))
 }

pa(__filename)

//  Q3

function obj (path){
    console.log(paths.format(path))
}

let path={
   root: 'D:\\',
   dir: 'D:\\Route\\Assignment2',  
   base: 'index.js',
   ext: '.js',
   name: 'index'
    }

obj(path)

// Q4

function ext(file){
     console.log(paths.extname(file))
 }

 ext(__filename)

// Q5

function par(pa){
     let{name,ext} = pa
     let s =paths.parse(pa)
     console.log("Name --> "+s.name)
     console.log("Extension --> "+s.ext)
}

par(__filename)

//  Q6

function abs(file){
    console.log(paths.isAbsolute(file))
 }

abs(__filename)

//  Q7

function join(...p) {
     console.log(paths.join(...p))
 }

join("src", "components","App.js")

//  Q8

function re(file) {
    console.log(paths.resolve(file))
}

re("./index.js")

//  Q9

function join2(p1,p2) {
    console.log(paths.join(p1,p2))
}

let path1 = "/folder1"
let path2 = "/folder2/file.txt"

join2(path1,path2)

//  Q10

const fs = require("fs")

function remove(file) {
    fs.unlink(file,(err)=>
        {if(err){
            console.log(err)
        }else{
            console.log("The " + paths.basename(file) + " is deleted")}
        })
}

let g = "C:/Users/Leader Tech/Downloads/Assignment2.pdf"
remove(g)

//  Q11

function cre(file) {
    try{
    let fille = fs.mkdirSync(file)
    console.log("Add success --> "+file)}
    catch{
        console.log("already exist")
    }
}
let c = "D:/Route/Assignment3"
cre(c)

//  Q12

const{EventEmitter}= require("events")
const events = new EventEmitter() 

function welcom() {
    console.log("Welcome event triggered!")
}
  
events.on("start",welcom)
events.emit("start")

//  Q13

function login(name) {
    console.log("User logged in: "+name)
}

events.on("login",login)
events.emit("login","shahd")

//  Q14

function read(file) {
    console.log("the file content --> "+fs.readFileSync(file,"UTF-8"))
}

read('index.json')

//  Q15

let h
let convertFormate
function write(file){
   h = fs.readFileSync(file,"UTF-8") 
   convertFormate ="Async save"

   fs.writeFile(file,JSON.stringify(convertFormate),"UTF-8",((err)=>
        { 
        if(err){
            console.log("Error")
        }else{
            console.log("the file content --> "+fs.readFileSync(file,"UTF-8"))
        }
        })
    )}
    
write("index2.json")

//  Q16
function exist(file) {
        console.log(fs.existsSync(file))
}

exist("./index.json")

//  Q17

const os = require('os')

function plat() {
    console.log("platform --> "+os.platform())
    console.log('CPU architecture --> '+os.arch())

}
plat()
