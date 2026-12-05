const squad = [];

const firstAstronaut = {
  id: 1,
  name: "Andy",
  role: "Commander",
  isEVAEligible: true,
  priority: 3
};

// function addCrewMember(crew, astronaut) {
//     for (const member of crew) {
//         if (member.id === astronaut.id) {
//             console.log("Duplicate ID: " + astronaut.id);
//             return;
//         }
//     }
// }

function addCrewMember(crew, astronaut) {
  for (let i = 0; i < crew.length; i++) {
    if (crew[i].id === astronaut.id) {
      console.log("Duplicate ID: " + astronaut.id);
      return;
    }
  }
  
}