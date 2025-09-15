export const rules = [
    {
        no: 1,
        cm1: "M",
        cm2: "M",
        direction: "AB",
        condition: "SA and (MA + SM - 2) >= 0 and (MA + SM - 2) >= CA and SC == 0"
    },
    {
        no: 2,
        cm1: "M",
        cm2: "M",
        direction: "BA",
        condition: "(not SA) and (MB + SM - 2) >= 0 and (MB + SM - 2) >= CB and SC == 0"
    },
    {
        no: 3,
        cm1: "M",
        direction: "AB",
        condition: "SA and (MA + SM - 1) >= 0 and (MA + SM - 1) >= CA and SC == 0 and SM <= 1"
    },
    {
        no: 4,
        cm1: "M",
        direction: "BA",
        condition: "(not SA) and (MB + SM - 1) >= 0 and (MB + SM - 1) >= CB and SC == 0 and SM <= 1"
    },
        {
        no: 5,
        cm1: "C",
        cm2: "C",
        direction: "AB",
        condition: "SA and (CA + SC - 2) >= 0 and (CA + SC - 2) <= MA and SM == 0"
    },
    {
        no: 6,
        cm1: "C",
        cm2: "C",
        direction: "BA",
        condition: "(not SA) and (CB + SC - 2) >= 0 and (CB + SC - 2) <= MB and SM == 0"
    },
    {
        no: 7,
        cm1: "C",
        direction: "AB",
        condition: "SA and (CA + SC - 1) >= 0 and (CA + SC - 1) <= MA and SM == 0 and SC <= 1"
    },
    {
        no: 8,
        cm1: "C",
        direction: "BA",
        condition: "(not SA) and (CB + SC - 1) >= 0 and (CB + SC - 1) <= MB and SM == 0 and SC <= 1"
    },
    {
        no: 9,
        cm1: "C",
        cm2: "M",
        direction: "AB",
        condition: "SA and (CA + SC - 1) >= 0 and (MA + SM - 1) >= (CA + SC - 1) and (MA + SM - 1) >= 0 and SM <= 1 and SC <= 1"
    },
    {
        no: 10,
        cm1: "C",
        cm2: "M",
        direction: "BA",
        condition: "(not SA) and (CB + SC - 1) >= 0 and (MB + SM - 1) >= (CB + SC - 1) and (MB + SM - 1) >= 0 and SM <= 1 and SC <= 1"
    },


    {
        no: 11,
        cm1: "M",
        cm2: "M",
        direction: "SA", //INVERTED
        condition: "SA and SM == 2 and (MA + 2) <= 3 and (MA + 2) >= CA"
    },
    {
        no: 12,
        cm1: "M",
        direction: "SA", //INVERTED
        condition: "SA and SM >= 1 and (MA + 1) <= 3 and (MA + 1) >= CA"
    },
    {
        no: 13,
        cm1: "M",
        cm2: "M",
        direction: "SB", //INVERTED
        condition: "(not SA) and SM == 2 and (MB + 2) <= 3 and (MB + 2) >= CB"
    },
    {
        no: 14,
        cm1: "M",
        direction: "SB", //INVERTED
        condition: "(not SA) and SM >= 1 and (MB + 1) <= 3 and (MB + 1) >= CB"
    },
    {
        no: 15,
        cm1: "C",
        cm2: "C",
        direction: "SA", //INVERTED
        condition: "SA and SC == 2 and (CA + 2) <= 3 and (CA + 2) <= MA"
    },
    {
        no: 16,
        cm1: "C",
        direction: "SA", //INVERTED
        condition: "SA and SC >= 1 and (CA + 1) <= 3 and (CA + 1) <= MA"
    },
    {
        no: 17,
        cm1: "C",
        cm2: "C",
        direction: "SB", //INVERTED
        condition: "(not SA) and SC == 2 and (CB + 2) <= 3 and (CB + 2) <= MB"
    },
    {
        no: 18,
        cm1: "C",
        direction: "SB", //INVERTED
        condition: "(not SA)and SC >= 1 and (CB + 1) <= 3 and (CB + 1) <= MB"
    },
    {
        no: 19,
        cm1: "C",
        cm2: "M",
        direction: "SA", //INVERTED
        condition: "SA and SC == 1 and SM == 1 and (SC + CA) <= (MA + SM) and (SC + CA) <= 3 and (MA + SM) <= 3"
    },
    {
        no: 20,
        cm1: "C",
        cm2: "M",
        direction: "SB", //INVERTED
        condition: "(not SA) and SC == 1 and SM == 1 and (SC + CB) <= (MB + SM) and (SC + CB) <= 3 and (MB + SM) <= 3"
    }

];