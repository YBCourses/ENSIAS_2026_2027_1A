*-----------------------------------------------------------
* Title      : TP1_II3
* Description: programme du sujet, recopie tel quel (seance suivante)
*              A assembler, corriger si necessaire, puis analyser
*-----------------------------------------------------------
        movem.1 $0ff9000,d0-d3
        add.1   d3, d1
        adx1.   d2,d0
        movem.1 do-d1,$0ffa000
        trap    #0
