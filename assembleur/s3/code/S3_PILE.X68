* S3 : programme du TP3 (donnee de demonstration n = 3)
    ORG     $0FF9000
    DC.W    3
    ORG     $0FF8000
START:
    MOVE.L  #$0FFFFFE,A7
    MOVE    $0FF9000,D0
    MOVE    D0,-(A7)
    JSR     ADD_S
RES NOP
    TRAP    #0
* n + (n-1) + ... + 1
ADD_S MOVE    4(A7),D1
    MOVE    D1,D0
BCL SUBQ    #1,D1
    ADD     D1,D0
    CMP     #1,D1
    BNE     BCL
FIN RTS
    END     START
