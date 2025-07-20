// Default character template
const defaultCharacter = {
  id: 100000000,
  type: "character",
  action: "stand1",
  emotion: "default",
  skin: "2000",
  frame: 0,
  mercEars: false,
  illiumEars: false,
  highFloraEars: false,
  selectedItems: {
    Body: {
      id: 2000,
      region: "TWMS",
      version: "228",
    },
    Head: {
      id: 12000,
      region: "TWMS",
      version: "228",
    },
    Face: {
      requiredGender: 1,
      name: "Default Face",
      id: 28087,
      region: "KMS",
      version: "338",
    },
    Hair: {
      requiredGender: 2,
      name: "Default Hair",
      id: 30300,
      region: "TWMS",
      version: "228",
    },
    Gloves: {
      id: 1082002, // Black Work Gloves - using correct ID format
      region: "TWMS",
      version: "228",
    },
  },
  fhSnap: true,
  flipX: false,
  name: "Default Character",
  animating: false,
};

export default defaultCharacter;
