package graph

import (
	"github.com/saffronjam/saffron-hive/internal/auth"
	"github.com/saffronjam/saffron-hive/internal/graph/model"
	"github.com/saffronjam/saffron-hive/internal/store"
)

func passkeyResponse(input model.PasskeyResponseInput) auth.PasskeyResponse {
	return auth.PasskeyResponse{ID: input.ID, Credential: input.Credential}
}

func passkeyProof(input model.PasskeyProofInput) auth.PasskeyProof {
	proof := auth.PasskeyProof{Password: input.Password.Value()}
	if input := input.Assertion.Value(); input != nil {
		assertion := passkeyResponse(*input)
		proof.Assertion = &assertion
	}
	return proof
}

func mapPasskeyChallenge(challenge auth.Challenge, err error) (*model.PasskeyChallenge, error) {
	if err != nil {
		return nil, err
	}
	return &model.PasskeyChallenge{ID: challenge.ID, Options: challenge.Options}, nil
}

func mapPasskey(key store.Passkey) *model.Passkey {
	return &model.Passkey{
		ID: key.ID, Revision: int(key.Revision), Name: key.Name, RpID: key.RPID, CreatedAt: key.CreatedAt, LastUsedAt: key.LastUsedAt,
	}
}
