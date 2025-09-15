const { Parser } = require('expr-eval');
const { rules } = require('./rules.js'); 

const runLogic = () => {
    const parser = new Parser();
    const queue = [];
    const visualize = [];
    const visitedNodes = new Set(); 
    const n0 = {
        no: 1,
        MA: 3,
        MB: 0,
        SM: 0,
        CA: 3,
        CB: 0,
        SC: 0,
        SA: 1
    };
    const nf = "0300300";

    let index = 1;
    queue.push(n0);
    visualize.push(n0);
    visitedNodes.add("3003001");

    const expand = (node) => {
        function carry(first, M, SM, C, SC, second) {
            //console.log(first, second, C, SC)
            isM1 = first === "M";
            isM2 = second ? second === "M" : null;
            if(isM2 !== null){
                if (isM1 && isM2) {
                    if (SM == 0){
                        M-=2;
                        SM+=2;
                    } else if (SM == 1){
                        M--;
                        SM++;
                    }
                } else if ((isM1 && !isM2) || (!isM1 && isM2)) {
                    if (SM < 1){
                        M--;
                        SM++;
                    } 
                    if (SC < 1){
                        C--;
                        SC++;
                    } 
                } else {
                    if (SC == 0){
                        C-=2;
                        SC+=2;
                    } else if(SC == 1){
                        C--;
                        SC++;
                    }
                }
            } else{
                if(isM1 && SM == 0){
                    M--;
                    SM++;
                } else if (!isM1 && SC == 0){
                    C--;
                    SC++;
                }
            }
            return { M, SM, C, SC };
        }

        function leave(isM, M, SM, C, SC) {
            if (isM) {
                M++;
                SM--;
            } else {
                C++;
                SC--;
            }
            return { M, SM, C, SC };
        }

        for (const rule of rules) {
            let { MA, CA, MB, CB, SA, SM, SC } = node;
            const expression = parser.parse(rule.condition);
            if (!expression.evaluate({ MA, CA, MB, CB, SA, SM, SC })) {
                continue;
            }

            const action = rule.direction[0] == "S" ? -1 : 1;

            if (action == 1){
                const direction = rule.direction == "AB" ? -1 : 1;
                if (direction == -1){
                    const updatedValues = carry(rule.cm1, MA, SM, CA, SC, rule.cm2 ? rule.cm2 : null);
                    MA = updatedValues.M;
                    SM = updatedValues.SM;
                    CA = updatedValues.C;
                    SC = updatedValues.SC;
                } else{
                    const updatedValues = carry(rule.cm1, MB, SM, CB, SC, rule.cm2 ? rule.cm2 : null);
                    MB = updatedValues.M;
                    SM = updatedValues.SM;
                    CB = updatedValues.C;
                    SC = updatedValues.SC;
                }

                SA = direction === -1 ? 0 : 1;
            } else {
                const direction = rule.direction == "SA" ? -1 : 1;
                if (direction == -1){
                    const updatedValues = leave(rule.cm1 === "M", MA, SM, CA, SC);
                    MA = updatedValues.M;
                    SM = updatedValues.SM;
                    CA = updatedValues.C;
                    SC = updatedValues.SC;
                } else{
                    const updatedValues = leave(rule.cm1 === "M", MB, SM, CB, SC);
                    MB = updatedValues.M;
                    SM = updatedValues.SM;
                    CB = updatedValues.C;
                    SC = updatedValues.SC;
                }

                if (rule.cm2) {
                    if (direction == -1){
                        const updatedValues = leave(rule.cm2 === "M", MA, SM, CA, SC);
                        MA = updatedValues.M;
                        SM = updatedValues.SM;
                        CA = updatedValues.C;
                        SC = updatedValues.SC;
                    } else{
                        const updatedValues = leave(rule.cm2 === "M", MB, SM, CB, SC);
                        MB = updatedValues.M;
                        SM = updatedValues.SM;
                        CB = updatedValues.C;
                        SC = updatedValues.SC;
                    }
                }
            }

            const pattern = [MA, MB, SM, CA, CB, SC, SA].join('');
            if (pattern === nf) {
                found = true;
                return {
                    no: index + 1,
                    parent: node.no,
                    rule: rule.no,
                    MA: MA,
                    MB: MB,
                    SM: SM,
                    CA: CA,
                    CB: CB,
                    SC: SC,
                    SA: SA
                };
            }
            if (visitedNodes.has(pattern)) {
                //console.log(rule, node.no, pattern)
                continue;
            }
            index++;
            visitedNodes.add(pattern); 
            visualize.push({
                no: index,
                parent: node.no,
                rule: rule.no,
                MA: MA,
                MB: MB,
                SM: SM,
                CA: CA,
                CB: CB,
                SC: SC,
                SA: SA
            });
            queue.push({
                no: index,
                parent: node.no,
                rule: rule.no,
                MA: MA,
                MB: MB,
                SM: SM,
                CA: CA,
                CB: CB,
                SC: SC,
                SA: SA
            });
        }
    };

    while (queue.length > 0) { 
        //console.log(queue)
        const result = expand(queue.shift());
        if (result) {
            visualize.push(result);
            return visualize;
        }
    }

    return { error: "No solution found" };
};

module.exports = {
  runLogic,
};