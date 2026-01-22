import  {numbertoletter} from '../numbertoletter.js'

describe("it converts number grade to letter grade", function (){
    it("handles A" function (){
        let sGrade = numbertoletter(83);
        expect (sGrade). toBe ("A");
    })
    it("handles B" function (){
        let sGrade = numbertoletter(73);
        expect (sGrade). toBe ("B");
    })
    it("handles C" function (){
        let sGrade = numbertoletter(68);
        expect (sGrade). toBe ("C");
    })
    it("handles D" function (){
        let sGrade = numbertoletter(51);
        expect (sGrade). toBe ("D");
    })
    it("handles F" function (){
        let sGrade = numbertoletter(32);
        expect (sGrade). toBe ("F");
    })
})
