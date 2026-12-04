/*
Non convertire l'hash in stringa esadecimale per ogni tentativo. 
Controlla direttamente i byte. Cinque zeri esadecimali significano che i primi due byte valgono 0 e il terzo è minore di 0x10. 
Per sei zeri, i primi tre byte valgono 0.*/