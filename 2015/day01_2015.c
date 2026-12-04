#include <stdio.h>
#include <stdlib.h>

int main(void) {
    FILE *fp = fopen("input.txt", "r");
    if (fp == NULL) {
        perror("fopen");
        return EXIT_FAILURE;
    }
    int floor = 0, pos = 0, basement = 0;
    int ch;

    while ((ch = fgetc(fp)) != EOF) {
      pos++;
      if      (ch == '(') floor++;
      else if (ch == ')') floor--;

      
      if (floor == -1 && basement == 0)
        basement = pos;
  }

    printf("%d %d\n", floor, basement);
    fclose(fp);
    return EXIT_SUCCESS;
}
