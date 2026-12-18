*-----------------------------------------------------------
* Title      : TP1_II2
* Written by : ENSIAS - TP Microprocesseur
* Date       : 2026-2027
* Description: Addition en memoire, adressage absolu (donnees saisies dans View > Memory)
*-----------------------------------------------------------
    ORG     $1000
START:                  ; first instruction of program
    MOVE.B  $FF9000,D0
    MOVE.B  $FFA000,D1
    ADD.B   D0,D1
    MOVE.B  D1,$FFB000
    TRAP    #0
    END     START