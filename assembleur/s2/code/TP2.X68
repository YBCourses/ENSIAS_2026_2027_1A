*-----------------------------------------------------------
* Title      : TP2
* Description: addition de deux nombres de 64 bits
*-----------------------------------------------------------
    ORG     $1000
START:
    LEA     $0FF8000,A0
    MOVEA.L #$0FF9000,A1
    MOVEM.L (A0)+,D0-D3
    ADD.L   D3,D1
    ADDX.L  D2,D0
    MOVEM.L D0-D1,(A1)
    TRAP    #0
    END     START
