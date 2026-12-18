.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1929 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1929 demo
grafico:
	./bin/ara1929 grafico assets/grafico.svg
serve:
	./bin/ara1929 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1929 grafico /tmp/ara1929-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1929-grafico-check.svg
	./bin/ara1929 demo > /dev/null
	./bin/ara1929 plan exemplo/plating.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
