const characters = [
  {
    "name": "Harry Potter",
    "actor": "Daniel Radcliffe",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": "phoenix tail feather"
    },
    "alive": true,
    "image": "https://ik.imagekit.io/hpapi/harry.jpg"
  },
  {
    "name": "Hermione Granger",
    "actor": "Emma Watson",
    "gender": "female",
    "house": "Gryffindor",
    "wand": {
      "core": "dragon heartstring"
    },
    "alive": true,
    "image": "images/4c7e6819-a91a-45b2-a454-f931e4a7cce3.jpg"
  },
  {
    "name": "Ron Weasley",
    "actor": "Rupert Grint",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": "unicorn tail hair"
    },
    "alive": true,
    "image": "https://ik.imagekit.io/hpapi/ron.jpg"
  },
  {
    "name": "Draco Malfoy",
    "actor": "Tom Felton",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": "unicorn tail hair"
    },
    "alive": true,
    "image": "images/af95bd8a-dfae-45bb-bc69-533860d34129.jpg"
  },
  {
    "name": "Minerva McGonagall",
    "actor": "Dame Maggie Smith",
    "gender": "female",
    "house": "Gryffindor",
    "wand": {
      "core": "dragon heartstring"
    },
    "alive": true,
    "image": "images/ca3827f0-375a-4891-aaa5-f5e8a5bad225.jpg"
  },
  {
    "name": "Cedric Diggory",
    "actor": "Robert Pattinson",
    "gender": "male",
    "house": "Hufflepuff",
    "wand": {
      "core": "unicorn hair"
    },
    "alive": false,
    "image": "images/d5c4daa3-c726-426a-aa98-fb40f3fba816.jpg"
  },
  {
    "name": "Cho Chang",
    "actor": "Katie Leung",
    "gender": "female",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": "images/8f9aa40b-5d7c-441e-ad32-4564ecda3b70.jpg"
  },
  {
    "name": "Severus Snape",
    "actor": "Alan Rickman",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": "images/3569d265-bd27-44d8-88e8-82fb0a848374.jpg"
  },
  {
    "name": "Rubeus Hagrid",
    "actor": "Robbie Coltrane",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": "images/36bfefd0-e0bb-4d11-be98-d1ef6117a77a.jpg"
  },
  {
    "name": "Neville Longbottom",
    "actor": "Matthew Lewis",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": "unicorn tail hair"
    },
    "alive": true,
    "image": "https://ik.imagekit.io/hpapi/neville.jpg"
  },
  {
    "name": "Luna Lovegood",
    "actor": "Evanna Lynch",
    "gender": "female",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": "images/861c4cde-2f0f-4796-8d8f-9492e74b2573.jpg"
  },
  {
    "name": "Ginny Weasley",
    "actor": "Bonnie Wright",
    "gender": "female",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": "images/1cd6dc64-01a9-4379-9cfd-1a7167ba1bb1.jpg"
  },
  {
    "name": "Sirius Black",
    "actor": "Gary Oldman",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": "images/2cfd2d4b-5d1e-4dc5-8837-37a97c7e2f2f.jpg"
  },
  {
    "name": "Remus Lupin",
    "actor": "David Thewlis",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": "unicorn tail hair"
    },
    "alive": false,
    "image": "images/b8f9095b-9de6-4d7d-83e0-4391af8f22e4.jpg"
  },
  {
    "name": "Arthur Weasley",
    "actor": "Mark Williams",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": "https://ik.imagekit.io/hpapi/arthur.jpg"
  },
  {
    "name": "Bellatrix Lestrange",
    "actor": "Helena Bonham Carter",
    "gender": "female",
    "house": "Slytherin",
    "wand": {
      "core": "dragon heartstring"
    },
    "alive": false,
    "image": "images/6afb1960-febd-418d-b604-e50c1b59459b.jpg"
  },
  {
    "name": "Lord Voldemort",
    "actor": "Ralph Fiennes",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": "phoenix tail feather"
    },
    "alive": false,
    "image": "images/efa802c8-ae18-4ae1-a524-49df21d05939.jpg"
  },
  {
    "name": "Horace Slughorn",
    "actor": "Jim Broadbent",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": "dragon heartstring"
    },
    "alive": true,
    "image": "images/2fb675cd-5505-4c8e-a54e-579e73bf4174.jpg"
  },
  {
    "name": "Kingsley Shacklebolt",
    "actor": "George Harris",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": "images/106cf68d-a86a-415e-ad75-6ad9a4ae24e4.jpg"
  },
  {
    "name": "Dolores Umbridge",
    "actor": "Imelda Staunton",
    "gender": "female",
    "house": "Slytherin",
    "wand": {
      "core": "dragon heartstring"
    },
    "alive": true,
    "image": "images/d58e7249-19d1-40bd-a43f-1da0497fe8aa.jpg"
  },
  {
    "name": "Lucius Malfoy",
    "actor": "Jason Isaacs",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": "dragon heartstring"
    },
    "alive": true,
    "image": "images/43403619-70cb-4a0c-b70a-6d5cae20e602.jpg"
  },
  {
    "name": "Vincent Crabbe",
    "actor": "Jamie Waylett",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": "images/04f9eb45-d843-4e29-a7d3-0bd49ed87f85.jpg"
  },
  {
    "name": "Gregory Goyle",
    "actor": "Josh Herdman",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": "images/a31ddc78-af12-4978-929c-3cc8a00a833e.jpg"
  },
  {
    "name": "Mrs Norris",
    "actor": "Maxime, Alanis and Tommy the cats",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": "images/b0620914-858d-46fc-8e6d-033c565e138b.jpg"
  },
  {
    "name": "Argus Filch",
    "actor": "David Bradley",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": "images/2b82cfb8-0440-4a57-a030-6d75a40c0d98.jpg"
  },
  {
    "name": "Mr Crabbe",
    "actor": "Paschal Friel",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Mr Goyle",
    "actor": "Alex Palmer",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Vernon Dursley",
    "actor": "Richard Griffiths",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Petunia Dursley",
    "actor": "Fiona Shaw",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Dudley Dursley",
    "actor": "Harry Melling",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Boa constrictor",
    "actor": "",
    "gender": "",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Lily Potter",
    "actor": "Geraldine Somerville",
    "gender": "female",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "James Potter",
    "actor": "Adrian Rawlins",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Albus Dumbledore",
    "actor": "Richard Harris",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Fawkes",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Madam Pomfrey",
    "actor": "Gemma Jones",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Mrs Figg",
    "actor": "Kathryn Hunter",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Marge Dursley",
    "actor": "Pam Ferris",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Ripper",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Yvonne",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Piers Polkiss",
    "actor": "Jason Boyd",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Dennis",
    "actor": "Christopher Rithin",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Malcolm",
    "actor": "Richard Macklin",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Gordon",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Miranda Gaushawk",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Bathilda Bagshot",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Adalbert Waffling",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Emeric Switch",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Phyllida Spore",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Arsenius Jigger",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Newt Scamander",
    "actor": "Eddie Redmayne",
    "gender": "male",
    "house": "Hufflepuff",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Quentin Trimble",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Tom",
    "actor": "Derek Deadman",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Doris Crockford",
    "actor": "Nina Young",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Quirinus Quirrel",
    "actor": "Ian Hart",
    "gender": "male",
    "house": "",
    "wand": {
      "core": "unicorn hair"
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Griphook",
    "actor": "Verne Troyer",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Madam Malkin",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Vindictus Viridian",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Garrick Ollivander",
    "actor": "John Hurt",
    "gender": "male",
    "house": "",
    "wand": {
      "core": "dragon heartstring"
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Hedwig",
    "actor": "Gizmo",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Trevor",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Hermes",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Errol",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Pigwidgeon",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Molly Weasley",
    "actor": "Julie Walters",
    "gender": "female",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Percy Weasley",
    "actor": "Chris Rankin",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Fred Weasley",
    "actor": "James Phelps",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "George Weasley",
    "actor": "Oliver Phelps",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Lee Jordan",
    "actor": "Luke Youngblood",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Bill Weasley",
    "actor": "Richard Fish",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Charlie Weasley",
    "actor": "Alex Crockford",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Fat Friar",
    "actor": "Simon Fisher-Becker",
    "gender": "male",
    "house": "Hufflepuff",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Peeves",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Hannah Abbott",
    "actor": "Charlotte Skeoch",
    "gender": "female",
    "house": "Hufflepuff",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Susan Bones",
    "actor": "Eleanor Columbus",
    "gender": "female",
    "house": "Hufflepuff",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Terry Boot",
    "actor": "Kevin Lee Yi",
    "gender": "male",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Mandy Brocklehurst",
    "actor": "Christina Petrou",
    "gender": "female",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Lavender Brown",
    "actor": "Kathleen Cauley",
    "gender": "female",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Millicent Bulstrode",
    "actor": "Helen Stuart",
    "gender": "female",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Justin Finch-Fletchley",
    "actor": "Edward Randell",
    "gender": "male",
    "house": "Hufflepuff",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Seamus Finnigan",
    "actor": "Devon Murray",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Mrs Finnigan",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Mr Finnigan",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Morag MacDougal",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Lily Moon",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Theodore Nott",
    "actor": "",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Mr Nott",
    "actor": "Philip Rham",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Pansy Parkinson",
    "actor": "Genevieve Gaunt",
    "gender": "female",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Parvati Patil",
    "actor": "Sitara Shah",
    "gender": "female",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Padma Patil",
    "actor": "Sharon Sandhu",
    "gender": "female",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Sally-Anne Perks",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Lisa Turpin",
    "actor": "",
    "gender": "female",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Blaise Zabini",
    "actor": "Louis Cordice",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Nearly Headless Nick",
    "actor": "John Cleese",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Bloody Baron",
    "actor": "Terence Bayler",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "The Wailing Widow",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Fat Lady",
    "actor": "Elizabeth Spriggs",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Pomona Sprout",
    "actor": "Miriam Margolyes",
    "gender": "female",
    "house": "Hufflepuff",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Cuthbert Binns",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Emeric the Evil",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Uric the Oddball",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Filius Flitwick",
    "actor": "Warwick Davis",
    "gender": "male",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Madam Hooch",
    "actor": "Zoë Wanamaker",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Oliver Wood",
    "actor": "Sean Biggerstaff",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Gregory the Smarmy",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Wizard Baruffio",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Angelina Johnson",
    "actor": "Danielle Tabor",
    "gender": "female",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Marcus Flint",
    "actor": "Jamie Yeates",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Alicia Spinet",
    "actor": "Leilah Sutherland",
    "gender": "female",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Katie Bell",
    "actor": "Emily Dale",
    "gender": "female",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Adrian Pucey",
    "actor": "Scot Fearn",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Miles Bletchley",
    "actor": "David Churchyard",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Terence Higgs",
    "actor": "Will Theakston",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Fang",
    "actor": "Hugo",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Fluffy",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Nicolas Flamel",
    "actor": "Brontis Jodorowsky",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Gellert Grindelwald",
    "actor": "Jamie Campbell Bower",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Norberta",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Ronan",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Bane",
    "actor": "Jason Piper",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Firenze",
    "actor": "Ray Fearon",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "The Giant Squid",
    "actor": "",
    "gender": "",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Murcus",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Elfrick the Eager",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Perenelle Flamel",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Bertie Bott",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Dobby",
    "actor": "Toby Jones",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Kreacher",
    "actor": "Timothy Bateson",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Mr Mason",
    "actor": "Jim Norton",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Mrs Mason",
    "actor": "Veronica Clifford",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Perkins",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Celestina Warbeck",
    "actor": "",
    "gender": "female",
    "house": "Gryffindor",
    "wand": {
      "core": "phoenix feather"
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Gilderoy Lockhart",
    "actor": "Kenneth Branagh",
    "gender": "male",
    "house": "",
    "wand": {
      "core": "dragon heartstring"
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "The Basilisk",
    "actor": "",
    "gender": "",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Mundungus Fletcher",
    "actor": "Andy Linden",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Mr Borgin",
    "actor": "Edward Tudor-Pole",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Mr Granger",
    "actor": "Tom Knight",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Mrs Granger",
    "actor": "Heather Bleasdale",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Dr Filibuster",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Colin Creevey",
    "actor": "Hugh Mitchell",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Gladys Gudgeon",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Veronica Smethley",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Patrick Delaney-Podmore",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Z. Nettles",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "D.J. Prod",
    "actor": "Chris Wilson",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Elsie Prod",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Moaning Myrtle",
    "actor": "Shirley Henderson",
    "gender": "female",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Godric Gryffindor",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Rowena Ravenclaw",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Helga Hufflepuff",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Salazar Slytherin",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Madame Pince",
    "actor": "Sally Mortemore",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Milicent Bullstroude",
    "actor": "Helen Stuart",
    "gender": "female",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Ernie Macmillan",
    "actor": "Louis Doyle",
    "gender": "male",
    "house": "Hufflepuff",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Armando Dippet",
    "actor": "Alfred Burke",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Penelope Clearwater",
    "actor": "Gemma Padley",
    "gender": "female",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Cornelius Fudge",
    "actor": "Robert Hardy",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Oblansk",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Aragog",
    "actor": "Julian Glover",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Mosag",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Stanley Shunpike",
    "actor": "Lee Ingleby",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Ernest Prang",
    "actor": "Jimmy Gardner",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Madam Marsh",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Florean Fortescue",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Sir Cadogan",
    "actor": "Paul Whitehouse",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Sybill Trelawney",
    "actor": "Emma Thompson",
    "gender": "female",
    "house": "",
    "wand": {
      "core": "unicorn hair"
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Buckbeak",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Peter Pettigrew",
    "actor": "Timothy Spall",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": "dragon heartstring"
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Crookshanks",
    "actor": "Crackerjack",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "The Trolley Witch",
    "actor": "Jean Southern",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "The Sorting Hat",
    "actor": "Leslie Phillips",
    "gender": "",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Madam Rosmerta",
    "actor": "Julie Christie",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Derek",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Septima Vector",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Cassius Warrington",
    "actor": "Ashley Hull",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Graham Montague",
    "actor": "",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Peregrine Derrick",
    "actor": "",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Lucian Bole",
    "actor": "",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Walden Macnair",
    "actor": "Peter Best",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Franc Bryce",
    "actor": "Eric Sykes",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Dot",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Bertha Jorkins",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Barty Crouch",
    "actor": "Roger Lloyd-Pack",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Barty Crouch Junior",
    "actor": "David Tennant",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Mrs Crouch",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Ludo Bagman",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Amos Diggory",
    "actor": "Jeff Rawle",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Mrs Diggory",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Mr Roberts",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Mrs Roberts",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Kevin",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Mr Payne",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Basil",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Archie Aymslowe",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Cuthbert Mockridge",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Gilbert Wimple",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Arnold Peasegood",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Broderick Bode",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Saul Croaker",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Ali Bashir",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Victor Krum",
    "actor": "Stanislav Ianevski",
    "gender": "male",
    "house": "",
    "wand": {
      "core": "dragon heartstring"
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Winky",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Narcissa Malfoy",
    "actor": "Helen McCrory",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Vasily Dimitrov",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Clara Ivanova",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Lev Zograf",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Alexei Levski",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Pyotr Vulchanov",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Ivan Volkov",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Connolly",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Barry Ryan",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Troy",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Mullet",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Moran",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Quigley",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Aidan Lynch",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Hassan Mostafa",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Dennis Creevey",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Aurora Sinistra",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Stewart Ackerley",
    "actor": "",
    "gender": "male",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Malcolm Baddock",
    "actor": "",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Eleanor Branstone",
    "actor": "",
    "gender": "female",
    "house": "Hufflepuff",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Owen Cauldwell",
    "actor": "",
    "gender": "male",
    "house": "Hufflepuff",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Emma Dobbs",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Laura Madley",
    "actor": "",
    "gender": "female",
    "house": "Hufflepuff",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Natalie McDonald",
    "actor": "",
    "gender": "female",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Graham Pritchard",
    "actor": "",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Orla Quirke",
    "actor": "",
    "gender": "female",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Kevin Whitby",
    "actor": "",
    "gender": "male",
    "house": "Hufflepuff",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Eloise Midgen",
    "actor": "Samantha Clinch",
    "gender": "female",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Alastor Moody",
    "actor": "Brendan Gleeson",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Madame Maxime",
    "actor": "Frances de la Tour",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Igor Karkaroff",
    "actor": "Predrag Bjelac",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Poliakoff",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Fawcett",
    "actor": "Alex Argenti",
    "gender": "female",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Summers",
    "actor": "",
    "gender": "male",
    "house": "Hufflepuff",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Fleur Delacour",
    "actor": "Clémence Poésy",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Gregorovic",
    "actor": "Rade Šerbedžija",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Rita Skeeter",
    "actor": "Miranda Richardson",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Stebbins",
    "actor": "",
    "gender": "male",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Wilhelmina Grubbly-Plank",
    "actor": "Apple Brook",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Bozo",
    "actor": "Peter O'Farrell",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Evan Rosier",
    "actor": "",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Wilkes",
    "actor": "",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Avery",
    "actor": "Richard Rosson",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Antonin Dolohov",
    "actor": "Arben Bajraktaraj",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Travers",
    "actor": "Tav MacDougall",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Marlene McKinnon",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Mulciber",
    "actor": "",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Augustus Rookwood",
    "actor": "Richard Trinder",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Frank Longbottom",
    "actor": "James Payton",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Alice Longbottom",
    "actor": "Lisa Wood",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Augusta Longbottom",
    "actor": "Leila Hoffman",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Violet",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Apollyon Pringle",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Ogg",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Mafalda Hopkirk",
    "actor": "Jessica Hynes",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Nymphadora Tonks",
    "actor": "Natalia Tena",
    "gender": "female",
    "house": "Hufflepuff",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Elphias Doge",
    "actor": "Peter Cartwright",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Dedalus Diggle",
    "actor": "David Brett",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Sturgis Podmore",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Hestia Jones",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Ragnok",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Alphard Black",
    "actor": "",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Regulus Black",
    "actor": "Tom Moorcroft",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Phineas Nigelus Black",
    "actor": "John Atterbury",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Araminta Meliflua Black",
    "actor": "",
    "gender": "female",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Elladora Black",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Mrs Black",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Andromeda Tonks",
    "actor": "",
    "gender": "female",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Ted Tonks",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Rodolphus Lestrange",
    "actor": "",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Rabastan Lestrange",
    "actor": "",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Eric Munch",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Bob",
    "actor": "Nicholas Blane",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Bengie Fenwick",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Edgar Bones",
    "actor": "Cliff Lanning",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Amelia Bones",
    "actor": "Sian Thomas",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Caradoc Dearborn",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Gideon Prewett",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Fabian Prewett",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Aberforth Dumbledore",
    "actor": "Jim McManus",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Dorcas Meadowes",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Algie Longbottom",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Anthony Goldstein",
    "actor": "",
    "gender": "male",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Doris Purkiss",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Euan Abercrombie",
    "actor": "",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Rose Zeller",
    "actor": "",
    "gender": "female",
    "house": "Hufflepuff",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Patricia Stimpson",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Kenneth Towler",
    "actor": "",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Vicky Frobisher",
    "actor": "",
    "gender": "female",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Geoffrey Hooper",
    "actor": "",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Cassandra Trelawney",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Michael Corner",
    "actor": "Ryan Nelson",
    "gender": "male",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Zacharias Smith",
    "actor": "Nick Shirm",
    "gender": "male",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Barnabas the Barmy",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Karkus",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Golgomath",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Fridwulfa",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Andrew Kirke",
    "actor": "",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Jack Sloper",
    "actor": "",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Everard",
    "actor": "Sam Beazley",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Dilys Derwent",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Hippocrates Smethwyck",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Augustus Pye",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Urquhart Rackharrow",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Willy Widdershins",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Agnes",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Miriam Strout",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Madam Puddifoot",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Summerby",
    "actor": "",
    "gender": "male",
    "house": "Hufflepuff",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Marietta Edgecombe",
    "actor": "",
    "gender": "female",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Madam Edgecombe",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "John Dawlish",
    "actor": "Richard Leaf",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Williamson",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Bradley",
    "actor": "",
    "gender": "male",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Roger Davies",
    "actor": "Henry Lloyd-Hughes",
    "gender": "male",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Grawp",
    "actor": "Tony Maudsley",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Griselda Marchbanks",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Eddie Carmichael",
    "actor": "",
    "gender": "male",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Daphne Greengrass",
    "actor": "",
    "gender": "female",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Tofty",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Tiberius Ogden",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Pierre Bonaccord",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Stubby Boardman",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Magorian",
    "actor": "Michael Wildman",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Emmeline Vance",
    "actor": "Brigitte Millar",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Herbert Chorley",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "The British Prime Minister",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Ulick Gamp",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Rufus Scrimgeour",
    "actor": "Bill Nighy",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Corban Yaxley",
    "actor": "Peter Mullan",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Fenrir Greyback",
    "actor": "Dave Legeno",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Dirk Cresswell",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Barnabas Cuffe",
    "actor": "Roger C. Bailey",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Ambrosius Flume",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Gwenog Jones",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Arkie Philpott",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Verity",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Arnold",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Romilda Vane",
    "actor": "Anna Shaffer",
    "gender": "female",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Cormac McLaggen",
    "actor": "Freddie Stroma",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Marcus Belby",
    "actor": "Robert Knox",
    "gender": "male",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Damocles Belby",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Tiberius",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Bertie Higgs",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Proudfoot",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Savage",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Humphrey Belcher",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Bob Ogden",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Morfin Gaunt",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Marvolo Gaunt",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Merope Gaunt",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Cecilia",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Tom Riddle",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Demelza Robins",
    "actor": "Katy Huxley-Golden",
    "gender": "female",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Jimmy Peakes",
    "actor": "",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Ritchie Coote",
    "actor": "Ashley Virgil",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Melinda Bobbin",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Leanne",
    "actor": "Isabella Laughland",
    "gender": "female",
    "house": "Hufflepuff",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Caractacus Burke",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Billy Stubbs",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Amy Benson",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Dennis Bishop",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Mrs Cole",
    "actor": "Amelda Brown",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Eric Whalley",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Vaisey",
    "actor": "",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Harper",
    "actor": "",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Urquhart",
    "actor": "",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Eldred Worple",
    "actor": "Paul Ritter",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Sanguini",
    "actor": "Charlie Bennison",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Gawain Robards",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Fergus",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Wilkie Twycross",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Cadwallader",
    "actor": "",
    "gender": "male",
    "house": "Hufflepuff",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Galatea Merrythought",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Hepzibah Smith",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Hokey",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Octavius Pepper",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Bertram Aubrey",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Eileen Prince",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Amycus Carrow",
    "actor": "Ralph Ineson",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Alecto Carrow",
    "actor": "Suzie Toase",
    "gender": "female",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Gibbon",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Tobias Snape",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Pius Thicknesse",
    "actor": "Guy Henry",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Wakanda",
    "actor": "Harriet Thorpe",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Charity Burbage",
    "actor": "Carolyn Pickles",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Percival Dumbledore",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Kendra Dumbledore",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Ariana Dumbledore",
    "actor": "Hebe Beardsall",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Betty Braithwaite",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Apolline Delacour",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Gabrielle Delacour",
    "actor": "Angelica Mandy",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Monsieur Delacour",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Dragomir Gorgovitch",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Xenophilius Lovegood",
    "actor": "Rhys Ifans",
    "gender": "male",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Pandora Lovegood",
    "actor": "",
    "gender": "female",
    "house": "Ravenclaw",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Muriel",
    "actor": "Matyelok Gibbs",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Bilius",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Thorfinn Rowle",
    "actor": "Rod Hunt",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Reg Cattermole",
    "actor": "Steffan Rhodri",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Albert Runcorn",
    "actor": "David O'Hara",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Arkie Alderton",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Mary Cattermole",
    "actor": "Kate Fleetwood",
    "gender": "female",
    "house": "",
    "wand": {
      "core": "unicorn hair"
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Maisie Cattermole",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Ellie Cattermole",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Alfred Cattermole",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Gornuk",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Bowman Wright",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Ivor Dillonsby",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Enid Smeek",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Egbert the Egregious",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Godelot",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Hereward",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Loxias",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Barnabas Deverill",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Arcus",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Livius",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Antioch Peverell",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Cadmus Peverell",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Ignotus Peverell",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Selwyn",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Scabior",
    "actor": "Nick Moran",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Ragnuk the First",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Ted Lupin",
    "actor": "Luke Newberry",
    "gender": "male",
    "house": "Hufflepuff",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Marius",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Bogrod",
    "actor": "Jon Key",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "The Grey Lady",
    "actor": "Nina Young",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Dexter Fortescue",
    "actor": "",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": false,
    "image": ""
  },
  {
    "name": "Lily Potter",
    "actor": "Daphne de Beistegui",
    "gender": "female",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "James Potter",
    "actor": "Will Dunn",
    "gender": "male",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Albus Severus Potter",
    "actor": "Arthur Bowen",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Rose Weasley",
    "actor": "Helena Barlow",
    "gender": "female",
    "house": "Gryffindor",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Hugo Weasley",
    "actor": "Ryan Turner",
    "gender": "male",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Scorpius Malfoy",
    "actor": "Bertie Gilbert",
    "gender": "male",
    "house": "Slytherin",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  },
  {
    "name": "Victoire Weasley",
    "actor": "",
    "gender": "female",
    "house": "",
    "wand": {
      "core": ""
    },
    "alive": true,
    "image": ""
  }
];
