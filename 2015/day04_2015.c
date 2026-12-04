#include <stdio.h>
#include <string.h>
#include <openssl/evp.h>

#define MD5_LEN 16

unsigned int compute_md5(const char *str, unsigned char *digest) {
    unsigned int digest_len = 0;

    EVP_MD_CTX *ctx = EVP_MD_CTX_new();
    EVP_DigestInit_ex(ctx, EVP_md5(), NULL);
    EVP_DigestUpdate(ctx, str, strlen(str));
    EVP_DigestFinal_ex(ctx, digest, &digest_len);
    EVP_MD_CTX_free(ctx);

    return digest_len;
}

static int has_leading_zeros(const unsigned char *d, unsigned int nzeros) {
    for (unsigned int i = 0; i < nzeros; i++) {
        unsigned char nibble = (i % 2 == 0) ? d[i / 2] >> 4 : d[i / 2] & 0x0F;
        if (nibble != 0) return 0;
    }
    return 1;
}

unsigned long find_lowest(const char *key, unsigned int nzeros, unsigned long start) {
    char input[64];
    unsigned char digest[MD5_LEN];

    for (unsigned long n = start; ; n++) {
        snprintf(input, sizeof input, "%s%lu", key, n);
        compute_md5(input, digest);
        if (has_leading_zeros(digest, nzeros)) return n;
    }
}

int main(void) {
    const char *key = "iwrupvqb";

    unsigned long p1 = find_lowest(key, 5, 1);
    unsigned long p2 = find_lowest(key, 6, p1);

    printf("%lu\n%lu\n", p1, p2);
    return 0;
}