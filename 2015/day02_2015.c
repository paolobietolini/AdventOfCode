#include <stdio.h>
#include <stdlib.h>

int main(void) {

  FILE *fp = fopen("input.txt", "r");
  if (!fp) {
      perror("fopen");
      return EXIT_FAILURE;
  }
  
  int l, w, h;
  int p1 = 0, p2 = 0;
  while (fscanf(fp, "%dx%dx%d", &l, &w, &h)== 3) {
      int lw = l * w;
      int wh = w * h;
      int hl = h * l;
      int min = lw;

      if (wh < min) min = wh;
      if (hl < min) min = hl;
      p1 += 2 * (lw + wh + hl) + min;
      int max = l;
      if (w > max) max = w;
      if (h > max) max = h;
      p2 += 2 * (l + w + h - max) + l * w * h;
  }
    printf("%d\n%d\n", p1, p2);
    fclose(fp);
    return EXIT_SUCCESS;
}