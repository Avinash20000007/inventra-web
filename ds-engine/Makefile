CC ?= gcc
CFLAGS = -std=c11 -O2 -Wall -Wextra -Werror -pedantic
SOURCES = array.c linkedlist.c stack.c queue.c circularqueue.c hashing.c bst.c avl.c heap.c graph.c trie.c sorting.c searching.c engine.c
TARGET = inventra-engine

all: $(TARGET)

$(TARGET): $(SOURCES) *.h
	$(CC) $(CFLAGS) $(SOURCES) engine_main.c -o $(TARGET)

clean:
	@rm -f $(TARGET) inventra-tests

test:
	$(CC) $(CFLAGS) $(SOURCES) ../tests/test_engine.c -o inventra-tests
	./inventra-tests
