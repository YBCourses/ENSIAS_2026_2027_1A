*-----------------------------------------------------------
* Title      : TP1_II2_data
* Written by : ENSIAS - TP Microprocesseur
* Date       : 2026-2027
* Description: Variante : les donnees sont ecrites dans le source avec DC.B
*-----------------------------------------------------------
    ORG     $FF9000
A   DC.B    $12
    ORG     $FFA000
B   DC.B    $18
    ORG     $1000
START:                  ; first instruction of program
    MOVE.B  A,D0
    MOVE.B  B,D1
    ADD.B   D0,D1
    MOVE.B  D1,$FFB000
    TRAP    #0
    END     START