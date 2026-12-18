*-----------------------------------------------------------
* Title      : TP1_00
* Written by : ENSIAS - TP Microprocesseur
* Date       : 2026-2027
* Description: Premier programme : MOVE, ADD, AND
*-----------------------------------------------------------
    ORG     $1000
START:                  ; first instruction of program
    MOVE    #3,D0
    MOVE    #5,D1
    MOVE    D0,D3
    ADD     D1,D3
    AND     D1,D0
    TRAP    #0
    END     START       ; last line of source